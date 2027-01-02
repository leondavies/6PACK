import Link from 'next/link';
import PageHeader from '../../components/PageHeader';
import SEO, { FAQPageSchema } from '../../components/SEO';
import { cheapCreatine, groups, MAX_AGE_DAYS, rankOffers, shops } from '../../data/supplementPrices';

const url = 'https://www.6pack.co.nz/supplement-prices/';
const title = 'Supplement Prices NZ: Compare Protein and Creatine';
const description =
  'Compare NZ prices for popular protein, creatine and pre-workout, including delivery and the real cost per 25g of protein, 5g of creatine or serve.';

// Rebuild the page daily so old prices drop off even if the price job stops running.
export const revalidate = 86400;

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: 'website',
    siteName: '6Pack NZ',
    locale: 'en_NZ',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

const day = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const autoShops = Object.values(shops).filter((s) => s.auto).map((s) => s.name).join(' and ');
const money = (n) => `$${n.toFixed(2)}`;

const faqs = [
  {
    question: 'Does 6Pack earn money from these links?',
    answer:
      'No. None of these are paid links, and no shop or brand paid to be listed. If that ever changes we will say so here, and it will not change the order.',
  },
  {
    question: 'How often are the prices updated?',
    answer: `${autoShops} prices are checked automatically every day. We check the other shops by hand, and every price shows the date we last checked it. We remove any price we haven’t checked for ${MAX_AGE_DAYS} days. Shops change prices often, so confirm the price before you pay.`,
  },
  {
    question: 'Is expensive creatine better than cheap creatine?',
    answer:
      'The type matters more than the brand. The International Society of Sports Nutrition calls creatine monohydrate the most studied and effective form, and it is sold at every price. If you play drug-tested sport, it is worth paying more for a product tested for banned substances.',
  },
  {
    question: 'Why is my favourite shop missing?',
    answer:
      'We cover six shops so far. Chemist Warehouse’s website was offline when we built this page, and some shops’ terms limit how their information can be used.',
  },
];

const th = 'py-2 pr-4 align-bottom font-bold';
const td = 'py-3 pr-4 align-top';

function OfferTable({ product, size }) {
  const { rows, margin } = rankOffers(size, product.dose);
  const notes = rows.filter((row) => row.note);
  return (
    <section className="mt-8">
      <h3 className="text-xl font-extrabold">{size.size}</h3>
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="region" aria-label={`${product.name} ${size.size} prices`}>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b-2 border-ink">
              <th scope="col" className={th}>Shop</th>
              <th scope="col" className={th}>Tub</th>
              <th scope="col" className={th}>Delivered</th>
              <th scope="col" className={th}>Per {product.unit}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.shop} className="border-b border-gray-200">
                <th scope="row" className={`${td} font-medium`}>
                  <a href={row.url} target="_blank" rel="nofollow noopener noreferrer" data-cta={`price_${row.shop}`} className="link">{row.name}</a>
                  <span className="block text-sm font-normal text-gray-600">{day(row.checked)}</span>
                </th>
                <td className={td}>{money(row.price)}</td>
                <td className={td}>{row.delivery === null ? 'Fee not published' : money(row.total)}</td>
                <td className={`${td} ${i === 0 ? 'font-bold' : ''}`}>
                  {row.delivery === null && 'from '}{money(row.perDose)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {margin !== null && (
        <p className="mt-3 text-gray-700">
          {rows[0].name} is cheapest as long as delivery costs less than {money(margin)}.
        </p>
      )}
      {notes.map((row) => <p key={row.shop} className="mt-3 text-gray-700">{row.note}</p>)}
    </section>
  );
}

export default function SupplementPricesPage() {
  // A comparison needs at least two shops.
  const sections = groups
    .map((group) => ({
      ...group,
      products: group.products
        .map((product) => ({ ...product, sizes: product.sizes.filter((size) => rankOffers(size, product.dose).rows.length > 1) }))
        .filter((product) => product.sizes.length > 0),
    }))
    .filter((group) => group.products.length > 0);
  const cheap = cheapCreatine
    .map((item) => ({ ...item, best: rankOffers(item, item.dose).best }))
    .filter((item) => item.best);

  return (
    <>
      <SEO
        structuredData={{ type: 'WebPage', data: { name: title, description, url } }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Supplement Prices', url: '/supplement-prices/' },
        ]}
      />
      <FAQPageSchema faqs={faqs} />

      <PageHeader
        title="Supplement prices in NZ"
        intro="Where to buy popular protein, creatine and pre-workout for less. We rank shops by the delivered price, then show what you really pay per serve."
      />

      <div className="wrap pb-20">
        <div className="max-w-3xl">
          <p className="text-lg font-bold">{autoShops} prices update daily. The rest are checked by hand, with the date beside each one. No shop paid to be here.</p>

          <h2 className="display mt-10 text-4xl sm:text-5xl">Best prices at a glance</h2>
          <p className="mt-4 text-lg text-gray-700">
            For more brands, see our full lists of <Link href="/supplement-prices/whey-protein/" data-cta="prices_whey" className="link">whey protein</Link> and <Link href="/supplement-prices/creatine/" data-cta="prices_creatine_top" className="link">creatine</Link>, ranked by cost.
            If you play drug-tested sport, start with <Link href="/supplement-prices/tested-protein/" data-cta="prices_tested" className="link">tested protein powders</Link>.
          </p>
          {sections.map((group) => (
            <div key={group.title} className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={`Best ${group.title.toLowerCase()} prices`}>
              <table className="w-full table-fixed text-left">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className={`${th} w-2/5`}>{group.title}</th>
                    <th scope="col" className={th}>Cheapest shop</th>
                    <th scope="col" className={th}>Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {group.products.flatMap((product) => product.sizes.map((size) => {
                    const { best } = rankOffers(size, product.dose);
                    return (
                      <tr key={size.id} className="border-b border-gray-200">
                        <th scope="row" className={`${td} font-medium`}>
                          <a href={`#${product.id}`} className="link">{product.name}</a>, {size.size}
                        </th>
                        <td className={td}>{best.name}, {money(best.total)}{best.delivery === null && ' plus delivery'}</td>
                        <td className={td}><strong>{money(best.perDose)}</strong> per {product.unit}</td>
                      </tr>
                    );
                  }))}
                </tbody>
              </table>
            </div>
          ))}

          {cheap.length > 0 && (
            <>
              <h2 className="display mt-14 text-4xl sm:text-5xl">Shop-brand creatine costs less</h2>
              <p className="mt-4 text-lg leading-relaxed text-gray-700">
                You don’t need a big brand for creatine. These are plain monohydrate too, and the prices include delivery:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
                {cheap.map(({ id, name, note, best }) => (
                  <li key={id}>
                    <a href={best.url} target="_blank" rel="nofollow noopener noreferrer" data-cta={`price_${best.shop}`} className="link font-bold">{name}</a>: {money(best.total)} from {best.name}, or {Math.round(best.perDose * 100)} cents per 5g. {note}
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            The <a href="https://link.springer.com/article/10.1186/s12970-017-0173-z" target="_blank" rel="noopener noreferrer" className="link">International Society of Sports Nutrition</a> calls
            monohydrate the most studied and effective form of creatine. We haven’t tested any of these powders.
            See <Link href="/supplement-prices/creatine/" data-cta="prices_creatine" className="link">every creatine we compare</Link>, ranked by cost.
          </p>

          {sections.flatMap((group) => group.products).map((product) => (
            <section key={product.id} id={product.id} className="mt-14 scroll-mt-24">
              <h2 className="display text-4xl sm:text-5xl">{product.name}</h2>
              <p className="mt-3 text-lg text-gray-700">{product.about}</p>
              {product.sizes.map((size) => <OfferTable key={size.id} product={product} size={size} />)}
            </section>
          ))}

          <h2 className="display mt-14 text-4xl sm:text-5xl">How we compare</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">Delivery counts.</strong> We add each shop’s standard fee for one tub. Rural delivery can cost more, and some shops let you collect for free.</li>
            <li><strong className="text-ink">Unpublished fees.</strong> Mighty Ape shows delivery at checkout, and Payless Supplements doesn’t publish its fee for orders under $100. We allow $5 when ranking them, the highest flat fee the other shops charge.</li>
            <li><strong className="text-ink">Protein, not powder.</strong> We divide the price by the protein on the label. Other flavours can differ slightly. Pre-workouts are priced per serve, and each has different ingredients, so compare shops and not brands.</li>
            <li><strong className="text-ink">In date and open to everyone.</strong> We leave out members-only prices, sold-out tubs and anything past its best before date.</li>
          </ul>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Not sure which to buy? Read our <Link href="/articles/nz-protein-powder-buying-guide/" data-cta="prices_protein_guide" className="link">comparison of Optimum, Musashi and NZProtein</Link>,
            or use the <Link href="/calculators/macro/" data-cta="prices_macro" className="link">macro calculator</Link> to see if you need protein powder at all.
          </p>

          <h2 className="display mt-14 text-4xl sm:text-5xl">Common questions</h2>
          <dl className="mt-4 border-t-2 border-ink">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-200 py-5">
                <dt className="text-xl font-bold">{faq.question}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-gray-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-lg text-gray-700">
            Spotted a wrong price? <a href="mailto:info@6pack.co.nz?subject=Supplement%20prices" data-cta="prices_report" className="link">Email us</a> and we’ll fix it.
          </p>
        </div>
      </div>
    </>
  );
}
