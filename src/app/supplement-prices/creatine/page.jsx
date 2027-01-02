import Link from 'next/link';
import PageHeader from '../../../components/PageHeader';
import SEO, { FAQPageSchema } from '../../../components/SEO';
import { MAX_AGE_DAYS, rankCreatine, shops } from '../../../data/supplementPrices';

const url = 'https://www.6pack.co.nz/supplement-prices/creatine/';
const title = 'Cheapest Creatine NZ: Prices Compared Daily';
const description =
  'Plain creatine monohydrate from NZ shops, ranked by the real cost per 5g with delivery included. Prices are checked every day.';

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
const money = (n) => `$${n.toFixed(2)}`;
const cents = (n) => `${Math.round(n * 100)}c`;
const autoShops = Object.values(shops).filter((s) => s.auto).map((s) => s.name).join(' and ');

const faqs = [
  {
    question: 'How much creatine should I take?',
    answer:
      'The usual recommendation is 3 to 5g a day. The time of day doesn’t matter much, so pick one you’ll remember.',
  },
  {
    question: 'Do I need a loading phase?',
    answer:
      'No. In a 1996 study, 20g a day filled the muscles in 6 days and 3g a day got to about the same level in 28 days. Loading is faster, but it uses 120g of powder in the first week.',
  },
  {
    question: 'Does creatine cause hair loss?',
    answer:
      'A 2025 trial found no difference in hair or hormones between men taking 5g a day and men taking a placebo. It was small and short, with 38 men finishing 12 weeks, so it isn’t the final word.',
  },
  {
    question: 'Is creatine safe?',
    answer:
      'The International Society of Sports Nutrition found no compelling evidence of harm in healthy people, including at doses well above 5g a day. Some of its authors have ties to supplement companies. Talk to your doctor first if you have kidney disease, take medication or are pregnant.',
  },
  {
    question: 'How often are these prices updated?',
    answer: `${autoShops} prices are checked automatically every day. We check other shops by hand and remove any price we haven’t checked for ${MAX_AGE_DAYS} days. Every price shows the date we last checked it.`,
  },
];

const th = 'py-2 pr-3 align-bottom font-bold';
const td = 'py-3 pr-3 align-top';
const h2 = 'display mt-14 text-4xl sm:text-5xl';
const p = 'mt-4 text-lg leading-relaxed text-gray-700';

function ShopLink({ tub, children }) {
  return (
    <a href={tub.best.url} target="_blank" rel="nofollow noopener noreferrer" data-cta={`creatine_${tub.best.shop}`} className="link">{children}</a>
  );
}

const cost = (tub) => `${money(tub.best.total)}${tub.best.delivery === null ? ' plus delivery' : ' delivered'}`;

export default function CreatinePricesPage() {
  const tubs = rankCreatine();
  const cheapest = tubs[0];
  // Two months is the shortest supply worth paying delivery for.
  const starter = tubs.filter((t) => t.amount >= 300).sort((a, b) => a.best.rank - b.best.rank)[0];
  const tested = tubs.find((t) => t.tested);
  const dearest = tubs.at(-1);

  return (
    <>
      <SEO
        structuredData={{ type: 'WebPage', data: { name: title, description, url } }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Supplement Prices', url: '/supplement-prices/' },
          { name: 'Creatine', url: '/supplement-prices/creatine/' },
        ]}
      />
      <FAQPageSchema faqs={faqs} />

      <PageHeader
        title="Cheapest creatine in NZ"
        intro="Plain creatine monohydrate, ranked by what 5g really costs once you add delivery."
      />

      <div className="wrap pb-20">
        <div className="max-w-3xl">
          {cheapest && (
            <>
              <h2 className="display text-4xl sm:text-5xl">Our picks today</h2>
              <ul className="mt-4 list-disc space-y-3 pl-6 text-lg text-gray-700">
                <li>
                  <strong className="text-ink">Cheapest per serve:</strong> <ShopLink tub={cheapest}>{cheapest.name} {cheapest.size}</ShopLink> from {cheapest.best.name}.
                  It’s {cost(cheapest)}, or <strong className="text-ink">{cents(cheapest.best.perDose)} per 5g</strong>. That’s about ${Math.round(cheapest.best.perDose * 365)} for a year.
                </li>
                {starter && starter.id !== cheapest.id && (
                  <li>
                    <strong className="text-ink">Lowest price for two months or more:</strong> <ShopLink tub={starter}>{starter.name} {starter.size}</ShopLink> from {starter.best.name}.
                    It’s {cost(starter)}, or {cents(starter.best.perDose)} per 5g, and lasts about {Math.round(starter.amount / 5 / 30)} months.
                  </li>
                )}
                {tested && (
                  <li>
                    <strong className="text-ink">Cheapest tested for banned substances:</strong> <ShopLink tub={tested}>{tested.name} {tested.size}</ShopLink> from {tested.best.name}.
                    It’s {cost(tested)}, or {cents(tested.best.perDose)} per 5g. <a href="#tested" className="link">What tested means</a>.
                  </li>
                )}
              </ul>
              <p className={p}>
                The dearest tub here costs {cents(dearest.best.perDose)} per 5g, and the active ingredient is the same. No shop or brand paid to be here, and we haven’t tested any of these powders.
              </p>
            </>
          )}

          <h2 className={h2}>Every tub, cheapest first</h2>
          <p className={p}>All of these are unflavoured creatine monohydrate powder. Delivery is the shop’s standard fee for one tub, and rural delivery can cost more.</p>
          <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Creatine prices, cheapest first">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th scope="col" className={th}>Creatine</th>
                  <th scope="col" className={th}>Cheapest shop</th>
                  <th scope="col" className={th}>Delivered</th>
                  <th scope="col" className="py-2 align-bottom font-bold">Per 5g</th>
                </tr>
              </thead>
              <tbody>
                {tubs.map((tub) => (
                  <tr key={tub.id} className="border-b border-gray-200">
                    <th scope="row" className={`${td} font-medium`}>
                      {tub.name}
                      <span className="block text-sm font-normal text-gray-600">{tub.size}{tub.tested && `, ${tub.tested}`}</span>
                    </th>
                    <td className={td}>
                      <ShopLink tub={tub}>{tub.best.name}</ShopLink>
                      <span className="block text-sm text-gray-600">{day(tub.best.checked)}</span>
                    </td>
                    <td className={td}>{tub.best.delivery === null ? `${money(tub.best.total)} plus delivery` : money(tub.best.total)}</td>
                    <td className="py-3 align-top font-bold">{tub.best.delivery === null && 'from '}{cents(tub.best.perDose)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={p}>
            Want to see what each shop charges for Optimum Nutrition or Musashi creatine? See the <Link href="/supplement-prices/#optimum-creatine" data-cta="creatine_all_prices" className="link">full price comparison</Link>.
          </p>

          <h2 className={h2}>Compare grams, not serves</h2>
          <p className={p}>
            A “serve” is whatever the brand says it is. MuscleTech’s 402g tub claims 134 serves, and Switch Nutrition’s 500g tub claims 200. They get there with 3g and 2.5g scoops.
            At 5g a day, those tubs last 80 and 100 days.
          </p>
          <p className={p}>To check any tub yourself, divide the weight in grams by 5. That’s how many days it lasts. Then divide the price by that number.</p>

          <h2 className={h2}>When a big tub isn’t cheaper</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">You won’t finish it.</strong> A 1kg bag lasts about 6 and a half months at 5g a day. The 2.27kg tub lasts 15, so check the best before date first.</li>
            <li><strong className="text-ink">You’re buying protein anyway.</strong> Add a small tub to an order that already has free delivery. Our prices assume you’re only buying creatine.</li>
          </ul>

          <h2 className={h2}>Is it worth paying more?</h2>
          <p className={p}>
            <strong className="text-ink">For a fancier type, no.</strong> A <a href="https://doi.org/10.1016/j.heliyon.2022.e12113" target="_blank" rel="noopener noreferrer" className="link">2022 study of 175 creatine products</a> on Amazon found
            that other forms cost about twice as much per gram as monohydrate. It rated about 88% of them as having little or no evidence behind them.
          </p>
          <p className={p}>
            <strong className="text-ink">For a finer powder, only if grit bothers you.</strong> “Micronised” and “200 mesh” mean the powder is ground smaller so it mixes more easily. Creapure is a German-made brand of the same monohydrate.
          </p>

          <h3 id="tested" className="mt-8 scroll-mt-24 text-2xl font-extrabold">If you play drug-tested sport</h3>
          <p className={p}>
            Look for a batch-tested product, then match the batch number on your tub to the tester’s list. We show a tester’s name where the shop says the product is certified.
            It lowers your risk but doesn’t remove it. <a href="https://drugfreesport.org.nz/supplements/" target="_blank" rel="noopener noreferrer" className="link">Drug Free Sport NZ</a> says even a tested batch can’t be guaranteed free of banned substances.
          </p>

          <h2 className={h2}>Common questions</h2>
          <dl className="mt-4 border-t-2 border-ink">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-200 py-5">
                <dt className="text-xl font-bold">{faq.question}</dt>
                <dd className="mt-2 text-lg leading-relaxed text-gray-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-gray-700">
            Sources: <a href="https://doi.org/10.1152/jappl.1996.81.1.232" target="_blank" rel="noopener noreferrer" className="link">Hultman 1996 on loading</a>,{' '}
            <a href="https://doi.org/10.1186/s12970-021-00412-w" target="_blank" rel="noopener noreferrer" className="link">Antonio 2021 on dose</a>,{' '}
            <a href="https://doi.org/10.1080/15502783.2025.2495229" target="_blank" rel="noopener noreferrer" className="link">Lak 2025 on hair loss</a> and{' '}
            <a href="https://doi.org/10.1186/s12970-017-0173-z" target="_blank" rel="noopener noreferrer" className="link">Kreider 2017 on safety</a>.
          </p>
          <p className="mt-8 text-lg text-gray-700">
            Spotted a wrong price, or a cheaper tub? <a href="mailto:info@6pack.co.nz?subject=Creatine%20prices" data-cta="creatine_report" className="link">Email us</a> and we’ll check it.
          </p>
        </div>
      </div>
    </>
  );
}
