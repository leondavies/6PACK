// Tests for the price page. Run with `npm run check:prices`.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { groups, cheapCreatine, creatineTubs, wheyTubs, rankCreatine, rankOffers, rankWhey, shops, everyBatch, MAX_AGE_DAYS } from '../src/data/supplementPrices.js';
import { applyReading, readPrice } from './update-prices.mjs';

const data = JSON.parse(fs.readFileSync(new URL('../src/data/supplementOffers.json', import.meta.url), 'utf8'));
const all = [...groups.flatMap((g) => g.products).flatMap((p) => p.sizes), ...cheapCreatine, ...creatineTubs, ...wheyTubs];
const sizes = [...new Map(all.map((s) => [s.id, s])).values()];
all.forEach((s) => assert.equal(s.amount, sizes.find((x) => x.id === s.id).amount, `${s.id} has two amounts`));

// Every size has prices, every price belongs to a size, and every row is usable.
assert.deepEqual(sizes.map((s) => s.id).sort(), Object.keys(data).sort());
for (const [id, offers] of Object.entries(data)) {
  assert.equal(new Set(offers.map((o) => o.shop)).size, offers.length, `${id} lists a shop twice`);
  for (const o of offers) {
    assert.ok(shops[o.shop] && o.price > 5 && o.price < 500, `${id} ${o.shop}`);
    assert.match(o.checked, /^\d{4}-\d\d-\d\d$/);
    assert.match(o.url, /^https:\/\//);
    if (offers.length > 1) assert.ok(offers.some((x) => shops[x.shop].auto), `${id} has no automatic price`);
  }
}

// Reading a page
const page = (offers) => `<script type="application/ld+json">${JSON.stringify({
  '@type': 'ProductGroup', name: 'Whey',
  hasVariant: offers.map(([name, price, stock, cur = 'NZD']) => ({
    '@type': 'Product', name, offers: [{ '@type': 'Offer', price, priceCurrency: cur, availability: `https://schema.org/${stock}` }],
  })),
})}</script>`;
assert.deepEqual(readPrice(page([['A', 80, 'OutOfStock'], ['B', 100, 'InStock'], ['C', 110, 'InStock']])), { price: 100 });
assert.deepEqual(readPrice(page([['Choc B/B 9/26', 50, 'InStock'], ['B', 100, 'InStock']])), { price: 100 });
assert.deepEqual(readPrice(page([['A', 60, 'InStock', 'AUD'], ['B', 100, 'InStock']])), { price: 100 });
assert.deepEqual(readPrice(page([['A', 80, 'OutOfStock']])), { soldOut: true });
const sizesPage = page([['1.5Lb / Choc', 60, 'InStock'], ['5Lb / Choc', 160, 'InStock'], ['5Lb / Vanilla', 165, 'InStock'], ['350G / Plain', 32, 'InStock'], ['350G X 2 / Plain', 30, 'InStock']]);
assert.deepEqual(readPrice(sizesPage, '5Lb'), { price: 160 });
assert.deepEqual(readPrice(sizesPage, '350G'), { price: 32 });
assert.equal(readPrice(sizesPage, '10Lb'), null);
const suffixes = page([['300G - Out of stock', 30, 'OutOfStock'], ['1Kg + Promotion', 72, 'InStock'], ['200G - Clearance', 20, 'InStock']]);
assert.deepEqual(readPrice(suffixes, '300G'), { soldOut: true });
assert.deepEqual(readPrice(suffixes, '1Kg'), { price: 72 });
assert.deepEqual(readPrice(suffixes, '200G'), { soldOut: true });
assert.equal(readPrice('<html>Just a moment...</html>'), null);

// Applying it
const offer = () => ({ shop: 'xplosiv', price: 100, checked: '2027-01-01' });
let o = offer();
assert.equal(applyReading(o, { price: 90 }, '2027-01-02'), null);
assert.deepEqual([o.price, o.checked], [90, '2027-01-02']);
o = offer();
assert.ok(applyReading(o, { price: 10 }, '2027-01-02'));
assert.deepEqual(o, offer(), 'a suspicious price must not change anything');
assert.ok(applyReading(o, null, '2027-01-02'));
assert.deepEqual(o, offer());
applyReading(o, { soldOut: true }, '2027-01-02');
assert.equal(o.soldOut, true);
applyReading(o, { price: 100 }, '2027-01-03');
assert.equal(o.soldOut, undefined);

// Ranking: delivery counts, and sold-out or old prices disappear
const now = Date.parse('2027-02-01');
const at = (days) => new Date(now - days * 864e5).toISOString().slice(0, 10);
const source = { t: [
  { shop: 'xplosiv', price: 98, checked: at(0) },
  { shop: 'nzMuscle', price: 99, checked: at(MAX_AGE_DAYS) },
  { shop: 'sportsfuel', price: 50, checked: at(MAX_AGE_DAYS + 1) },
  { shop: 'payless', price: 40, checked: at(0), soldOut: true },
] };
const { rows } = rankOffers({ id: 't', amount: 100 }, 5, now, source);
assert.deepEqual(rows.map((r) => r.shop), ['nzMuscle', 'xplosiv']);
assert.equal(rankOffers({ id: 't', amount: 100 }, 5, now, { t: [] }).best, null);

const latest = Date.parse(Object.values(data).flat().map((x) => x.checked).sort().at(-1));
for (const ranked of [rankCreatine(latest, data), rankWhey(latest, data)]) {
  assert.ok(ranked.length >= 5, 'too few prices to publish');
  assert.ok(ranked.every((t, i) => !i || ranked[i - 1].best.rank / ranked[i - 1].amount <= t.best.rank / t.amount));
}
assert.ok(wheyTubs.every((t) => ['whey', 'isolate', 'blend'].includes(t.type)));
// A tested claim needs a link to the tester's own list.
const testers = { 'Informed Sport': 'https://sport.wetestyoutrust.com/', 'Informed Choice': 'https://choice.wetestyoutrust.com/', HASTA: 'https://hasta.org.au/product/' };
assert.ok(wheyTubs.every((t) => (t.tested ? t.listing?.startsWith(testers[t.tested]) : !t.listing)));
assert.ok(rankWhey(latest, data).some((t) => everyBatch.includes(t.tested)), 'no every-batch protein to show');

console.log(`Price checks passed: ${sizes.length} sizes, ${Object.values(data).flat().length} prices.`);
