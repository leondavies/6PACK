// Prices for /supplement-prices/. Every price was read on the shop's own product page
// on `pricesChecked`. When you update prices, check every row, then change the date.
// Leave out tubs that are past their best before date, sold out or members-only.
export const pricesChecked = '2027-01-02';

// Standard NZ delivery. `fee: null` means the shop doesn't publish it.
export const shops = {
  mightyApe: { name: 'Mighty Ape', freeOver: null, fee: null },
  nzMuscle: { name: 'NZ Muscle', freeOver: 70, fee: 5 },
  payless: { name: 'Payless Supplements', freeOver: 100, fee: null },
  sportsfuel: { name: 'Sportsfuel', freeOver: 70, fee: 3.95 },
  xplosiv: { name: 'Xplosiv', freeOver: 100, fee: 3.99 },
};

// The highest flat fee above. Only used to rank shops that don't publish a fee.
const ASSUMED_FEE = 5;

const nzm = 'https://nzmuscle.co.nz/products/';
const sf = 'https://www.sportsfuel.co.nz/products/';
const pl = 'https://paylesssupplements.co.nz/products/';
const xp = 'https://xplosiv.nz/';

// `amount` is grams of protein (or creatine) in the tub; `dose` is what we price.
export const products = [
  {
    id: 'optimum-whey',
    name: 'Optimum Nutrition Gold Standard 100% Whey',
    unit: '25g protein',
    dose: 25,
    about:
      'The label gives 24g of protein per scoop, with whey isolate listed first. Sportsfuel lists it as Informed Choice certified.',
    sizes: [
      {
        size: '2.27kg (5lb)',
        amount: 74 * 24,
        offers: [
          { shop: 'mightyApe', price: 153, url: 'https://www.mightyape.co.nz/mn/buy/mighty-ape-optimum-nutrition-gold-standard-100-whey-double-rich-chocolate-227kg-21513026/' },
          { shop: 'payless', price: 169.95, url: `${pl}optimum-nutrition-100-whey-5lb` },
          { shop: 'xplosiv', price: 179.95, url: `${xp}optimum-nutrition-gold-standard-whey-100-5lb.html` },
          { shop: 'sportsfuel', price: 199.94, url: `${sf}optimum-gold-standard-100-whey-protein` },
          { shop: 'nzMuscle', price: 199.95, url: `${nzm}optimum-nutrition-gold-standard-100-whey-protein` },
        ],
        note: 'The Mighty Ape price is for Double Rich Chocolate without a membership. Payless also had a $119.95 tub, but it was marked best before September 2026, so we left it out.',
      },
      {
        size: '907g (2lb)',
        amount: 907 * 0.79,
        offers: [
          { shop: 'payless', price: 84.95, url: `${pl}optimum-nutrition-100-whey-protein-2lb` },
          { shop: 'xplosiv', price: 98.95, url: `${xp}optimum-nutrition-100-gold-standard-whey-2lb.html` },
          { shop: 'nzMuscle', price: 99.95, url: `${nzm}optimum-nutrition-gold-standard-100-whey-protein` },
          { shop: 'sportsfuel', price: 109.94, url: `${sf}optimum-gold-standard-100-whey-protein` },
        ],
        note: 'NZ Muscle had four flavours at $99.95. Double Rich Chocolate and some others were $109.95.',
      },
    ],
  },
  {
    id: 'musashi-whey',
    name: 'Musashi 100% Whey',
    unit: '25g protein',
    dose: 25,
    about: 'The vanilla label gives 77.9g of protein per 100g. Musashi says every batch is tested for banned substances.',
    sizes: [
      {
        size: '2kg',
        amount: 2000 * 0.779,
        offers: [
          { shop: 'payless', price: 139.95, url: `${pl}musashi-100-whey` },
          { shop: 'xplosiv', price: 143.95, url: `${xp}musashi-100-whey-2kg.html` },
          { shop: 'sportsfuel', price: 149.94, url: `${sf}musashi-100-whey-900g` },
          { shop: 'nzMuscle', price: 149.95, url: `${nzm}musashi-100-whey-protein` },
        ],
        note: 'Musashi lists the same tub at $202.90 on its own website.',
      },
      {
        size: '900g',
        amount: 900 * 0.779,
        offers: [
          { shop: 'payless', price: 64.95, url: `${pl}musashi-100-whey` },
          { shop: 'nzMuscle', price: 69.95, url: `${nzm}musashi-100-whey-protein` },
          { shop: 'xplosiv', price: 71.95, url: `${xp}musashi-100-whey-909g.html` },
          { shop: 'sportsfuel', price: 79.94, url: `${sf}musashi-100-whey-900g` },
        ],
      },
    ],
  },
  {
    id: 'optimum-creatine',
    name: 'Optimum Nutrition Creatine Powder',
    unit: '5g creatine',
    dose: 5,
    about: 'Plain creatine monohydrate with nothing added.',
    sizes: [
      {
        size: '1.2kg',
        amount: 1200,
        offers: [
          { shop: 'xplosiv', price: 89.95, url: `${xp}optimum-nutrition-creatine-powder-1-2kg.html` },
          { shop: 'sportsfuel', price: 99.94, url: `${sf}on-creatine-300g` },
          { shop: 'nzMuscle', price: 99.95, url: `${nzm}optimum-nutrition-creatine-powder` },
        ],
      },
      {
        size: '600g',
        amount: 600,
        offers: [
          { shop: 'xplosiv', price: 53.95, url: `${xp}optimum-nutrition-creatine-powder-600g.html` },
          { shop: 'payless', price: 56.95, url: `${pl}optimum-nutrition-creatine-600g` },
          { shop: 'sportsfuel', price: 59.94, url: `${sf}on-creatine-300g` },
          { shop: 'nzMuscle', price: 59.95, url: `${nzm}optimum-nutrition-creatine-powder` },
        ],
      },
      {
        size: '300g',
        amount: 300,
        offers: [
          { shop: 'xplosiv', price: 35.95, url: `${xp}optimum-nutrition-creatine-powder-300g.html` },
          { shop: 'payless', price: 39.85, url: `${pl}optimum-nutrition-micronised-creatine-powder` },
          { shop: 'sportsfuel', price: 39.94, url: `${sf}on-creatine-300g` },
          { shop: 'nzMuscle', price: 39.95, url: `${nzm}optimum-nutrition-creatine-powder` },
        ],
      },
    ],
  },
  {
    id: 'musashi-creatine',
    name: 'Musashi 100% Creatine',
    unit: '5g creatine',
    dose: 5,
    about: 'The unflavoured powder, not the flavoured version, capsules or chewable tablets.',
    sizes: [
      {
        size: '600g',
        amount: 600,
        offers: [
          { shop: 'payless', price: 54.95, url: `${pl}musashi-100-creatine` },
          { shop: 'sportsfuel', price: 59.94, url: `${sf}musashi-100-creatine` },
        ],
        note: 'Sold out at NZ Muscle when we checked.',
      },
      {
        size: '350g',
        amount: 350,
        offers: [
          { shop: 'payless', price: 34.95, url: `${pl}musashi-100-creatine` },
          { shop: 'sportsfuel', price: 39.94, url: `${sf}musashi-100-creatine` },
          { shop: 'nzMuscle', price: 39.95, url: `${nzm}musashi-100-creatine-350g` },
        ],
      },
    ],
  },
];

// Work out delivery, the delivered total and the cost per dose, cheapest first.
export function rankOffers(size, dose) {
  const rows = size.offers.map((offer) => {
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
  });
  rows.sort((a, b) => a.rank - b.rank);

  // If the cheapest shop hides its delivery fee, how high could it go before it loses?
  const [best, ...others] = rows;
  const nextKnown = others.filter((r) => r.delivery !== null).sort((a, b) => a.total - b.total)[0];
  const margin = best.delivery === null && nextKnown ? nextKnown.total - best.price : null;
  return { rows, best, margin };
}
