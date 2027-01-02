import Link from 'next/link';
import PageHeader from '../../../components/PageHeader';
import { PriceRanking, ShopLink, cost, money } from '../../../components/PriceRanking';
import SEO, { FAQPageSchema } from '../../../components/SEO';
import { MAX_AGE_DAYS, rankWhey, shops } from '../../../data/supplementPrices';

const url = 'https://www.6pack.co.nz/supplement-prices/whey-protein/';
const title = 'Cheapest Whey Protein NZ: Prices Compared Daily';
const description =
  'Whey protein from NZ shops, ranked by the real cost per 25g of protein with delivery included. Pure whey, isolates and blends, checked every day.';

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

const autoShops = Object.values(shops).filter((s) => s.auto).map((s) => s.name).join(' and ');

const faqs = [
  {
    question: 'Do I need protein powder to build muscle?',
    answer:
      'No. A review of 49 studies found that extra protein helped people who lift gain about 0.3kg more lean mass on average. The benefit stopped at about 1.6g of protein per kg of body weight a day, from food and powder combined.',
  },
  {
    question: 'Is isolate better than concentrate?',
    answer:
      'Isolate is filtered more, so it has less fat, carbs and lactose. It can suit you if lactose upsets your stomach or you are counting every calorie. Otherwise, 25g of protein counts the same towards your daily total.',
  },
  {
    question: 'Why is whey protein so expensive?',
    answer:
      'Demand for high-protein food has grown faster than the supply of whey, which pushed up the price of the raw ingredient through 2026.',
  },
  {
    question: 'How often are these prices updated?',
    answer: `${autoShops} prices are checked automatically every day. We check other shops by hand and remove any price we haven’t checked for ${MAX_AGE_DAYS} days. Every price shows the date we last checked it.`,
  },
];

const h2 = 'display mt-14 text-4xl sm:text-5xl';
const p = 'mt-4 text-lg leading-relaxed text-gray-700';

function Pick({ label, tub, children }) {
  return (
    <li>
      <strong className="text-ink">{label}:</strong> <ShopLink tub={tub} cta="whey">{tub.name} {tub.size}</ShopLink> from {tub.best.name}.
      It’s {cost(tub)}, or <strong className="text-ink">{money(tub.best.perDose)} per 25g of protein</strong>. {children}
    </li>
  );
}

export default function WheyPricesPage() {
  const tubs = rankWhey();
  const whey = tubs.filter((t) => t.type === 'whey');
  const isolate = tubs.filter((t) => t.type === 'isolate');
  const blend = tubs.filter((t) => t.type === 'blend');
  const tested = tubs.find((t) => t.tested && t.type !== 'blend');
  const upfront = whey.toSorted((a, b) => a.best.rank - b.best.rank)[0];

  return (
    <>
      <SEO
        structuredData={{ type: 'WebPage', data: { name: title, description, url } }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Supplement Prices', url: '/supplement-prices/' },
          { name: 'Whey Protein', url: '/supplement-prices/whey-protein/' },
        ]}
      />
      <FAQPageSchema faqs={faqs} />

      <PageHeader
        title="Cheapest whey protein in NZ"
        intro="Ranked by what 25g of protein really costs, with delivery included. That’s about one scoop."
      />

      <div className="wrap pb-20">
        <div className="max-w-3xl">
          <h2 className="display text-4xl sm:text-5xl">Our picks today</h2>
          <ul className="mt-4 list-disc space-y-3 pl-6 text-lg text-gray-700">
            {whey[0] && <Pick label="Cheapest pure whey" tub={whey[0]} />}
            {upfront && upfront.id !== whey[0].id && <Pick label="Smallest spend on pure whey" tub={upfront} />}
            {isolate[0] && <Pick label="Cheapest isolate" tub={isolate[0]} />}
            {tested && tested.id !== whey[0]?.id && (
              <Pick label="Cheapest tested for banned substances" tub={tested}><a href="#tested" className="link">What tested means</a>.</Pick>
            )}
          </ul>
          <p className={p}>No shop or brand paid to be here. We read the labels and do the maths, but we haven’t taste-tested or lab-tested these powders.</p>

          {whey.length > 0 && (
            <>
              <h2 className={h2}>Pure whey</h2>
              <p className={p}>Whey is the only protein source in these, going by the label or the shop’s description. Most mix concentrate with some isolate. This is the best value for most people.</p>
              <PriceRanking tubs={whey} cta="whey" heading="Pure whey" per="25g" />
            </>
          )}

          {isolate.length > 0 && (
            <>
              <h2 className={h2}>Whey isolate</h2>
              <p className={p}>Filtered to remove most of the fat, carbs and lactose. Pay extra if that matters to you, not because it builds more muscle.</p>
              <PriceRanking tubs={isolate} cta="whey" heading="Isolate" per="25g" />
            </>
          )}

          {blend.length > 0 && (
            <>
              <h2 className={h2}>Blends</h2>
              <p className={p}>
                These mix whey with cheaper or slower proteins such as milk protein, or with creamer. Some still have “whey” in the name.
                They’re fine as a shake, but don’t compare them with pure whey on price alone.
              </p>
              <PriceRanking tubs={blend} cta="whey" heading="Blend" per="25g" />
            </>
          )}

          <h2 className={h2}>“Whey” on the front doesn’t mean pure whey</h2>
          <p className={p}>Ingredients are listed from most to least, so check what comes first. Two examples from labels we read on 2 January 2027:</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">Pack Nutrition Feral Whey Protein</strong> lists milk protein concentrate before whey. Its own page says it’s not for anyone who wants whey first.</li>
            <li><strong className="text-ink">Optimum Nutrition Performance Whey</strong> lists a creamer made with glucose syrup and coconut oil. It’s 56% protein, while Optimum’s Gold Standard is about 79%.</li>
          </ul>

          <h2 className={h2}>How to check any tub</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg text-gray-700">
            <li>Find the protein per serve and the number of serves on the label.</li>
            <li>Multiply them to get the total protein in the tub.</li>
            <li>Divide the price by that number, then multiply by 25.</li>
          </ol>
          <p className={p}>
            Ignore the cost per serve. Serves here range from 25g to 45g of powder, with anywhere from 18g to 30g of protein.
            Our <Link href="/articles/nz-protein-powder-buying-guide/" data-cta="whey_guide" className="link">protein powder guide</Link> covers
            more label tricks, and compares NZProtein, which sells through its own site.
          </p>

          <h2 id="tested" className={`${h2} scroll-mt-24`}>If you play drug-tested sport</h2>
          <p className={p}>
            We only show a tester’s name when the product is on that tester’s own list. Some testers check every batch and some only spot-check, so
            see <Link href="/supplement-prices/tested-protein/" data-cta="whey_tested" className="link">tested protein powders compared</Link> before you choose.
            Match the batch number on your tub to the tester’s list before you use it.
            It lowers your risk but doesn’t remove it. <a href="https://drugfreesport.org.nz/supplements/" target="_blank" rel="noopener noreferrer" className="link">Drug Free Sport NZ</a> says even a tested batch can’t be guaranteed free of banned substances.
          </p>

          <h2 className={h2}>How we work it out</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">Protein</strong> comes from the label or the shop’s page. Other flavours can differ slightly.</li>
            <li><strong className="text-ink">Delivery</strong> is the shop’s standard fee for one tub. Rural delivery can cost more.</li>
            <li><strong className="text-ink">Price</strong> is the cheapest flavour in stock. We leave out clearance tubs and members-only prices.</li>
          </ul>
          <p className={p}>
            Not sure how much protein you need? Use the <Link href="/calculators/macro/" data-cta="whey_macro" className="link">macro calculator</Link> first.
            You may already get enough from food. We also compare <Link href="/supplement-prices/creatine/" data-cta="whey_creatine" className="link">creatine prices</Link>.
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
            Sources: <a href="https://doi.org/10.1136/bjsports-2017-097608" target="_blank" rel="noopener noreferrer" className="link">Morton 2018 on protein and muscle</a> and{' '}
            <a href="https://www.nutraceuticalsworld.com/exclusives/whey-proteins-price-surge-is-easing-but-supply-challenges-persist/" target="_blank" rel="noopener noreferrer" className="link">Nutraceuticals World on whey prices</a>.
          </p>
          <p className="mt-8 text-lg text-gray-700">
            Spotted a wrong price, or a cheaper tub? <a href="mailto:info@6pack.co.nz?subject=Whey%20prices" data-cta="whey_report" className="link">Email us</a> and we’ll check it.
          </p>
        </div>
      </div>
    </>
  );
}
