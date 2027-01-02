// Products and maths for /supplement-prices/. The prices themselves are in
// supplementOffers.json, keyed by size id. scripts/update-prices.mjs rewrites the ones
// for shops marked `auto` every day; the rest are checked by hand.
import offers from './supplementOffers.json' with { type: 'json' };

// Standard NZ delivery. `fee: null` means the shop doesn't publish it.
// Only set `auto` for a shop that allows automated checks. NZ Muscle, Sportsfuel and
// Payless refuse them (HTTP 429), so they need a product feed or their permission.
export const shops = {
  mightyApe: { name: 'Mighty Ape', freeOver: null, fee: null },
  nzMuscle: { name: 'NZ Muscle', freeOver: 70, fee: 5 },
  payless: { name: 'Payless', freeOver: 100, fee: null },
  sportsfuel: { name: 'Sportsfuel', freeOver: 70, fee: 3.95 },
  sprintFit: { name: 'Sprint Fit', freeOver: 70, fee: 3.9, auto: true },
  xplosiv: { name: 'Xplosiv', freeOver: 100, fee: 3.99, auto: true },
};

// A price nobody has checked for this long is hidden.
export const MAX_AGE_DAYS = 30;

// The highest flat fee above. Only used to rank shops that don't publish a fee.
const ASSUMED_FEE = 5;

// `amount` is how much of `unit` the tub holds, from the label; `dose` is what we price.
const protein = { unit: '25g protein', dose: 25 };
const creatine = { unit: '5g creatine', dose: 5 };
const serve = { unit: 'serve', dose: 1 };

export const groups = [
  {
    title: 'Whey protein',
    products: [
      {
        id: 'optimum-whey', name: 'Optimum Nutrition Gold Standard 100% Whey', ...protein,
        about: 'The label gives 24g of protein per scoop, with whey isolate listed first. Sportsfuel lists it as Informed Choice certified.',
        sizes: [
          { id: 'optimum-whey-2270', size: '2.27kg (5lb)', amount: 74 * 24 },
          { id: 'optimum-whey-907', size: '907g (2lb)', amount: 907 * 0.79 },
        ],
      },
      {
        id: 'musashi-whey', name: 'Musashi 100% Whey', ...protein,
        about: 'The vanilla label gives 77.9g of protein per 100g. Musashi says every batch is tested for banned substances.',
        sizes: [
          { id: 'musashi-whey-2000', size: '2kg', amount: 2000 * 0.779 },
          { id: 'musashi-whey-900', size: '900g', amount: 900 * 0.779 },
        ],
      },
      {
        id: 'musashi-high-protein', name: 'Musashi High Protein', ...protein,
        about: 'A blend of whey, milk powders and pea protein. It has less protein than the wheys above, at 30g per 45g serve, so compare the cost per 25g and not the tub price.',
        sizes: [
          { id: 'musashi-high-protein-2000', size: '2kg', amount: (2000 * 30) / 45 },
          { id: 'musashi-high-protein-900', size: '900g', amount: (900 * 30) / 45 },
        ],
      },
      {
        id: 'muscletech-whey-gold', name: 'MuscleTech Nitro-Tech 100% Whey Gold', ...protein,
        about: 'Whey isolate and peptides, with 24g of protein per scoop and 69 serves in the tub.',
        sizes: [{ id: 'muscletech-whey-gold-2270', size: '5lb', amount: 69 * 24 }],
      },
    ],
  },
  {
    title: 'Whey isolate',
    products: [
      {
        id: 'optimum-isolate', name: 'Optimum Nutrition Gold Standard Isolate', ...protein,
        about: 'Filtered to remove most of the fat and carbs, with 25g of protein per serve. You pay more for that than for standard whey.',
        sizes: [
          { id: 'optimum-isolate-2270', size: '5lb', amount: 76 * 25 },
          { id: 'optimum-isolate-1360', size: '3lb', amount: 44 * 25 },
        ],
      },
      {
        id: 'rule1-isolate', name: 'Rule 1 Protein Isolate', ...protein,
        about: 'Whey isolate and hydrolysate, with 25g of protein per serve and 71 serves. Xplosiv lists it as Informed Choice certified.',
        sizes: [{ id: 'rule1-isolate-2270', size: '5lb', amount: 71 * 25 }],
      },
    ],
  },
  {
    title: 'Creatine',
    products: [
      {
        id: 'optimum-creatine', name: 'Optimum Nutrition Creatine Powder', ...creatine,
        about: 'Plain creatine monohydrate with nothing added.',
        sizes: [
          { id: 'optimum-creatine-1200', size: '1.2kg', amount: 1200 },
          { id: 'optimum-creatine-600', size: '600g', amount: 600 },
          { id: 'optimum-creatine-300', size: '300g', amount: 300 },
        ],
      },
      {
        id: 'musashi-creatine', name: 'Musashi 100% Creatine', ...creatine,
        about: 'The unflavoured powder, not the flavoured version, capsules or chewable tablets.',
        sizes: [
          { id: 'musashi-creatine-600', size: '600g', amount: 600 },
          { id: 'musashi-creatine-350', size: '350g', amount: 350 },
        ],
      },
    ],
  },
  {
    title: 'Pre-workout',
    products: [
      {
        id: 'curse', name: 'JNX Sports The Curse', ...serve,
        about: 'Xplosiv lists 147mg of caffeine and says to take one or two scoops. We price one scoop, so two would double the cost.',
        sizes: [{ id: 'curse-50', size: '50 serves', amount: 50 }],
      },
      {
        id: 'musashi-preworkout', name: 'Musashi Pre-Workout', ...serve,
        about: 'One scoop has 250mg of caffeine. Musashi advises against it for children under 15, pregnant or breastfeeding women and anyone sensitive to caffeine.',
        sizes: [{ id: 'musashi-preworkout-225', size: '225g (25 serves)', amount: 25 }],
      },
    ],
  },
];

// Shop-brand creatine sold by one shop, so there is nothing to compare it with.
export const cheapCreatine = [
  { id: 'xplosiv-creatine-2270', name: 'Xplosiv Creatine Monohydrate 5lb', amount: 454 * 5, note: 'It holds 454 serves, which is 15 months for one person, so check the best before date.' },
  { id: 'nowhey-creatine-1000', name: 'NoWhey Creatine Monohydrate 1kg', amount: 1000 },
].map((item) => ({ ...item, ...creatine }));

// Every plain, unflavoured creatine monohydrate powder on /supplement-prices/creatine/.
// `tested` is who lists it as tested for banned substances, as shown by the shop.
const tested = { 'optimum-creatine': 'Informed Choice' };
export const creatineTubs = [
  ...groups.flatMap((g) => g.products)
    .filter((p) => p.unit === creatine.unit)
    .flatMap((p) => p.sizes.map((s) => ({ ...s, name: p.name, tested: tested[p.id] }))),
  { id: 'xplosiv-creatine-2270', name: 'Xplosiv Creatine', size: '2.27kg (5lb)', amount: 454 * 5 },
  { id: 'nowhey-creatine-1000', name: 'NoWhey Creatine', size: '1kg', amount: 1000 },
  { id: 'nowhey-creatine-300', name: 'NoWhey Creatine', size: '300g', amount: 300 },
  { id: 'xplosiv-creatine-300', name: 'Xplosiv Creatine 200 Mesh', size: '300g', amount: 300 },
  { id: 'usn-creatine-200', name: 'USN Creatine', size: '200g', amount: 200 },
  { id: 'athletech-creatine-250', name: 'Athletech Pürest Creatine', size: '250g', amount: 250, tested: 'HASTA' },
  { id: 'zombie-creatine-1000', name: 'Zombie Labs Creatine', size: '1kg', amount: 1000 },
  { id: 'zombie-creatine-405', name: 'Zombie Labs Creatine', size: '405g', amount: 405 },
  { id: 'muscle-nation-creatine-1000', name: 'Muscle Nation Creatine', size: '1kg', amount: 1000 },
  { id: 'switch-creatine-1000', name: 'Switch Nutrition Creatine', size: '1kg', amount: 1000 },
  { id: 'switch-creatine-500', name: 'Switch Nutrition Creatine', size: '500g', amount: 500 },
  { id: 'nexus-creatine-500', name: 'Nexus Creatine', size: '500g', amount: 500 },
  { id: 'muscletech-creatine-402', name: 'MuscleTech Platinum Creatine', size: '402g', amount: 402 },
  { id: 'eat-me-creatine-350', name: 'Eat Me Creatine', size: '350g', amount: 350 },
  { id: 'eat-me-creapure-350', name: 'Eat Me Creapure Creatine', size: '350g', amount: 350 },
  { id: 'raiseys-creatine-350', name: 'Raisey’s Creatine', size: '350g', amount: 350 },
  { id: 'musclepharm-creatine-300', name: 'MusclePharm Select Creatine', size: '300g', amount: 300 },
  { id: 'pvl-creatine-300', name: 'PVL 100% Pure Creatine', size: '300g', amount: 300, tested: 'Informed Choice' },
];

// Every powder on /supplement-prices/whey-protein/. `type` comes from the ingredients or shop description,
// not the name on the tub: 'whey' has no other protein source, 'isolate' is whey isolate or
// hydrolysate, and 'blend' adds milk protein, caseinate, plant protein or creamer.
// Protein is serves x grams per serve from the label or shop page.
const wheyTypes = {
  'optimum-whey': { type: 'whey', tested: 'Informed Choice' },
  'musashi-whey': { type: 'whey', tested: 'Informed Sport' },
  'muscletech-whey-gold': { type: 'whey' },
  'musashi-high-protein': { type: 'blend', tested: 'Informed Sport' },
  'optimum-isolate': { type: 'isolate', tested: 'Informed Choice' },
  'rule1-isolate': { type: 'isolate', tested: 'Informed Choice' },
};
export const wheyTubs = [
  ...groups.flatMap((g) => g.products)
    .filter((p) => wheyTypes[p.id])
    .flatMap((p) => p.sizes.map((s) => ({ ...s, name: p.name, ...wheyTypes[p.id] }))),
  { id: 'balance-whey-2000', type: 'whey', name: 'Balance 100% Whey', size: '2kg', amount: 71 * 21 },
  { id: 'balance-whey-1000', type: 'whey', name: 'Balance 100% Whey', size: '1kg', amount: 35 * 21 },
  { id: 'basic-whey-2270', type: 'whey', name: 'Basic Supplements Basic Whey', size: '5lb', amount: 64 * 24 },
  { id: 'musclepharm-whey-2270', type: 'whey', name: 'MusclePharm Combat 100% Whey', size: '5lb', amount: 67 * 24, tested: 'Informed Choice' },
  { id: 'rule1-whey-2270', type: 'whey', name: 'Rule 1 Whey', size: '5lb', amount: 68 * 24, tested: 'Informed Choice' },
  { id: 'rule1-whey-907', type: 'whey', name: 'Rule 1 Whey', size: '2lb', amount: 28 * 24, tested: 'Informed Choice' },
  { id: 'ghost-whey-907', type: 'whey', name: 'Ghost Whey', size: '2lb', amount: 26 * 25 },
  { id: 'nothing-naughty-whey-1000', type: 'whey', name: 'Nothing Naughty Whey', size: '1kg', amount: 40 * 17.7 },
  { id: 'eat-me-whey-1000', type: 'whey', name: 'Eat Me Premium 100% Whey', size: '1kg', amount: (1000 * 23) / 31 },
  { id: 'xplosiv-whey-2270', type: 'whey', name: 'Xplosiv NZ Whey', size: '5lb', amount: 75 * 22, tested: 'HASTA' },
  { id: 'dymatize-isolate-2270', type: 'isolate', name: 'Dymatize ISO100', size: '5lb', amount: 70 * 25, tested: 'Informed Choice' },
  { id: 'dymatize-isolate-1360', type: 'isolate', name: 'Dymatize ISO100', size: '3lb', amount: 42 * 25, tested: 'Informed Choice' },
  { id: 'athletech-isolate-2270', type: 'isolate', name: 'Athletech ISO 27', size: '5lb', amount: (2270 * 27.1) / 34 },
  { id: 'athletech-isolate-907', type: 'isolate', name: 'Athletech ISO 27', size: '2lb', amount: (907 * 27.1) / 34 },
  { id: 'pvl-isolate-2270', type: 'isolate', name: 'PVL IsoGold', size: '5lb', amount: 76 * 27, tested: 'Informed Choice' },
  { id: 'basic-isolate-2270', type: 'isolate', name: 'Basic Supplements Isolate', size: '5lb', amount: 72 * 26 },
  { id: 'feral-blend-2270', type: 'blend', name: 'Pack Nutrition Feral Whey Protein', size: '5lb', amount: 58 * 21.7 },
  { id: 'xplosiv-blend-2270', type: 'blend', name: 'Xplosiv NZ Whey Blend', size: '5lb', amount: 58 * 22.4 },
  { id: 'optimum-performance-1950', type: 'blend', name: 'Optimum Nutrition Performance Whey', size: '1.95kg', amount: 50 * 22 },
  { id: 'athletech-purest-2270', type: 'blend', name: 'Athletech Pürest NZ Whey+', size: '5lb', amount: 57 * 25 },
];

export const rankCreatine = (now, source) => rankTubs(creatineTubs, creatine.dose, now, source);
export const rankWhey = (now, source) => rankTubs(wheyTubs, protein.dose, now, source);

// Tubs in stock somewhere, cheapest per dose first.
function rankTubs(tubs, dose, now = Date.now(), source = offers) {
  return tubs
    .map((tub) => ({ ...tub, best: rankOffers(tub, dose, now, source).best }))
    .filter((tub) => tub.best)
    .sort((a, b) => a.best.rank / a.amount - b.best.rank / b.amount);
}

// Work out delivery, the delivered total and the cost per dose, cheapest first.
// Leaves out sold-out tubs and prices that are too old to trust.
export function rankOffers(size, dose, now = Date.now(), source = offers) {
  const rows = (source[size.id] || [])
    .filter((o) => !o.soldOut && now - Date.parse(o.checked) < (MAX_AGE_DAYS + 1) * 864e5)
    .map((offer) => {
      const shop = shops[offer.shop];
      const free = shop.freeOver !== null && offer.price > shop.freeOver;
      const delivery = free ? 0 : shop.fee;
      const total = offer.price + (delivery ?? 0);
      return {
        ...offer,
        name: shop.name,
        delivery,
        total,
        perDose: (total / size.amount) * dose,
        rank: offer.price + (delivery ?? ASSUMED_FEE),
      };
    })
    .sort((a, b) => a.rank - b.rank);

  // If the cheapest shop hides its delivery fee, how high could it go before it loses?
  const [best = null, ...others] = rows;
  const nextKnown = others.filter((r) => r.delivery !== null).sort((a, b) => a.total - b.total)[0];
  const margin = best && best.delivery === null && nextKnown ? nextKnown.total - best.price : null;
  return { rows, best, margin };
}

export const lastChecked = Object.values(offers).flat().map((o) => o.checked).sort().at(-1);
