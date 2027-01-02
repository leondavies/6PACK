// Daily price check for /supplement-prices/. Run by .github/workflows/update-prices.yml.
// Reads each product page once, slowly, and only for shops marked `auto`. If a shop
// refuses, it stops asking that shop and keeps the old prices, which expire on their own.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { shops } from '../src/data/supplementPrices.js';

const FILE = new URL('../src/data/supplementOffers.json', import.meta.url);
const HEADERS = { 'User-Agent': 'PriceCheckBot/1.0 (daily price check, one request per product)' };
const GAP_MS = 3000;
// A bigger jump than this is more likely a page change or a mistake than a real price.
const MAX_CHANGE = 0.4;

// Cheapest in-stock NZD price in the page's schema.org data. Returns null if there is no
// product data at all, or { soldOut: true } if there is but nothing can be bought.
// `variant` picks one size on pages that list several, whose variants are named
// "5Lb / Vanilla" or "300G - Out of stock". A size that has vanished returns null, so a person looks at it.
export function readPrice(html, variant) {
  const found = [];
  const walk = (node, name, size = '') => {
    if (Array.isArray(node)) return node.forEach((n) => walk(n, name, size));
    if (!node || typeof node !== 'object') return;
    const label = `${name} ${node.name || ''}`;
    const ownSize = (node['@type'] === 'Product' ? node.name || '' : size).split('/')[0].replace(/\s+[-+]\s.*$/, '').trim().toLowerCase();
    if (node['@type'] === 'Offer' && node.price !== undefined && (!variant || ownSize === variant.toLowerCase())) {
      found.push({ ...node, label });
    }
    for (const [key, value] of Object.entries(node)) {
      if (key !== 'isRelatedTo' && key !== 'isSimilarTo') walk(value, label, ownSize);
    }
  };
  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      const nodes = [data, data['@graph']].flat().filter((n) => /^Product(Group)?$/.test(n?.['@type']));
      nodes.forEach((n) => walk(n, ''));
    } catch { /* not JSON, skip it */ }
  }
  if (!found.length) return null;
  const prices = found
    .filter((o) => o.priceCurrency === 'NZD' && /InStock$/.test(o.availability || ''))
    .filter((o) => !/\bB\/B\b|best before|clearance|\bdated\b|\bexpir/i.test(o.label))
    .map((o) => Number(o.price))
    .filter((p) => p > 0);
  return prices.length ? { price: Math.min(...prices) } : { soldOut: true };
}

// Applies one reading to an offer. Returns a message if a person should look at it.
export function applyReading(offer, reading, today) {
  if (!reading) return 'no price data on the page';
  if (reading.soldOut) {
    offer.soldOut = true;
    offer.checked = today;
    return null;
  }
  const change = Math.abs(reading.price - offer.price) / offer.price;
  if (change > MAX_CHANGE) return `price went from $${offer.price} to $${reading.price}, not applied`;
  offer.price = reading.price;
  offer.checked = today;
  delete offer.soldOut;
  return null;
}

async function main() {
  const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Pacific/Auckland' }).format(new Date());
  const todo = Object.values(data).flat().filter((o) => shops[o.shop].auto);
  const refused = new Set();
  const pages = new Map(); // Sizes that share a page share one request.
  const problems = [];
  let updated = 0;

  const check = async (offer) => {
    if (refused.has(offer.shop)) return;
    const before = offer.soldOut ? 'sold out' : `$${offer.price}`;
    const seen = pages.has(offer.url);
    try {
      if (!seen) {
        pages.set(offer.url, null);
        const reply = await fetch(offer.url, { headers: HEADERS, signal: AbortSignal.timeout(20000) });
        pages.set(offer.url, { ok: reply.ok, status: reply.status, html: await reply.text() });
      }
      const res = pages.get(offer.url);
      if (!res) throw new Error('page did not load');
      if (res.status === 403 || res.status === 429) {
        refused.add(offer.shop);
        problems.push(`${shops[offer.shop].name} refused the check (${res.status}), so we stopped asking`);
        return;
      }
      const problem = res.ok ? applyReading(offer, readPrice(res.html, offer.variant), today) : `page returned ${res.status}`;
      if (problem) problems.push(`${offer.url} ${offer.variant || ''}: ${problem}`);
      else {
        updated += 1;
        const after = offer.soldOut ? 'sold out' : `$${offer.price}`;
        console.log(`${before === after ? 'same   ' : 'CHANGED'} ${before} -> ${after} ${offer.url} ${offer.variant || ''}`);
      }
    } catch (error) {
      problems.push(`${offer.url}: ${error.message}`);
    }
    if (!seen) await new Promise((done) => setTimeout(done, GAP_MS));
  };

  // Shops run side by side, but each shop only ever gets one slow request at a time.
  await Promise.all([...new Set(todo.map((o) => o.shop))].map(async (shop) => {
    for (const offer of todo.filter((o) => o.shop === shop)) await check(offer);
  }));

  fs.writeFileSync(FILE, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`\nChecked ${updated} of ${todo.length} prices on ${today}.`);
  // Annotations show on the GitHub run page.
  problems.forEach((p) => console.log(`::warning::${p}`));
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `problems=${problems.length}\n`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
