import Link from 'next/link';
import PageHeader from '../../../components/PageHeader';
import { PriceRanking, ShopLink, cost, money } from '../../../components/PriceRanking';
import SEO, { FAQPageSchema } from '../../../components/SEO';
import { MAX_AGE_DAYS, everyBatch, rankWhey, shops } from '../../../data/supplementPrices';

const url = 'https://www.6pack.co.nz/supplement-prices/tested-protein/';
const title = 'Third-Party Tested Protein Powders NZ: Prices Compared';
const description =
  'Protein powders in NZ tested for banned substances by Informed Sport, HASTA or Informed Choice. See which test every batch, and the cheapest place to buy.';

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
    question: 'Does third-party tested mean the protein is better quality?',
    answer:
      'Not by itself. These programmes look for substances banned in sport. HASTA says it doesn’t check claims about ingredients or nutrition, so a tested tub can still be a poor-value powder.',
  },
  {
    question: 'Do I need tested protein if I don’t compete?',
    answer:
      'You don’t need it to follow sport rules if you’re never drug-tested. Some tested powders cost about the same as untested ones, so you may not have to pay more for the extra check.',
  },
  {
    question: 'Can I still fail a drug test after using a tested protein?',
    answer:
      'Yes, it’s possible. Drug Free Sport NZ says you can have more confidence in a tested batch, but you can’t be 100% sure. If your tub is from a different batch, you have no assurance.',
  },
  {
    question: 'How often are these prices updated?',
    answer: `${autoShops} prices are checked automatically every day. We check other shops by hand and remove any price we haven’t checked for ${MAX_AGE_DAYS} days. Testing lists were last checked on 2 January 2027.`,
  },
];

const h2 = 'display mt-14 text-4xl sm:text-5xl';
const p = 'mt-4 text-lg leading-relaxed text-gray-700';
const ext = { target: '_blank', rel: 'noopener noreferrer', className: 'link' };

function Pick({ label, tub }) {
  return (
    <li>
      <strong className="text-ink">{label}:</strong> <ShopLink tub={tub} cta="tested">{tub.name} {tub.size}</ShopLink> from {tub.best.name}.
      It’s {cost(tub)}, or <strong className="text-ink">{money(tub.best.perDose)} per 25g of protein</strong>. Tested by {tub.tested}.
    </li>
  );
}

export default function TestedProteinPage() {
  const tubs = rankWhey().filter((t) => t.tested);
  const every = tubs.filter((t) => everyBatch.includes(t.tested));
  const spot = tubs.filter((t) => !everyBatch.includes(t.tested));
  const whey = every.find((t) => t.type === 'whey');
  const isolate = every.find((t) => t.type === 'isolate');

  return (
    <>
      <SEO
        structuredData={{ type: 'WebPage', data: { name: title, description, url } }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Supplement Prices', url: '/supplement-prices/' },
          { name: 'Tested Protein', url: '/supplement-prices/tested-protein/' },
        ]}
      />
      <FAQPageSchema faqs={faqs} />

      <PageHeader
        title="Tested protein powders in NZ"
        intro="Every powder here is on an independent tester’s own list. Some test every batch. Others only spot-check, and that matters if you could be drug-tested."
      />

      <div className="wrap pb-20">
        <div className="max-w-3xl">
          <h2 className="display text-4xl sm:text-5xl">Our picks today</h2>
          <p className={p}>These are the cheapest powders from programmes that test every batch.</p>
          <ul className="mt-4 list-disc space-y-3 pl-6 text-lg text-gray-700">
            {whey && <Pick label="Cheapest whey" tub={whey} />}
            {isolate && <Pick label="Cheapest isolate" tub={isolate} />}
          </ul>
          <p className={p}>No shop, brand or tester paid to be here. We haven’t lab-tested anything ourselves.</p>

          {every.length > 0 && (
            <>
              <h2 className={h2}>Every batch tested</h2>
              <p className={p}>
                Start here if you play drug-tested sport. Select the tester’s name to see the batches it has listed.
                {every.some((t) => t.id === 'athletech-pro6-2270') && ' Athletech Pro 6 also contains plant protein and 3g of creatine per serve.'}
              </p>
              <PriceRanking tubs={every} cta="tested" heading="Every batch" per="25g" />
            </>
          )}

          {spot.length > 0 && (
            <>
              <h2 className={h2}>Spot-checked</h2>
              <p className={p}>
                Informed Choice buys products from shops and tests at least one batch a month. Your tub could come from a batch nobody tested, so look it up.
              </p>
              <PriceRanking tubs={spot} cta="tested" heading="Spot-checked" per="25g" />
            </>
          )}

          <h2 className={h2}>What each name means</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">Informed Sport</strong> tests every batch before it goes on sale.</li>
            <li><strong className="text-ink">HASTA</strong> is an Australian lab. It says every batch of a certified product is independently tested.</li>
            <li><strong className="text-ink">Informed Choice</strong> is run by the same company as Informed Sport, but spot-checks batches instead of testing them all.</li>
          </ul>
          <p className={p}>The names Informed Sport and Informed Choice are easy to mix up. Check which logo is on your tub.</p>

          <h2 className={h2}>Check your tub before you open it</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg text-gray-700">
            <li>Find the batch number printed on the tub.</li>
            <li>Select the tester’s name in our table to open that product’s list.</li>
            <li>Match the batch number and the flavour. If yours isn’t there, don’t assume it was tested.</li>
            <li>Keep a photo of the batch number.</li>
          </ol>
          <p className={p}>
            <a href="https://drugfreesport.org.nz/supplements/" {...ext}>Drug Free Sport NZ</a> says food first is the safest option, and that no supplement is risk-free, even when its batch was tested.
          </p>

          <h2 className={h2}>What we left out</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-700">
            <li><strong className="text-ink">Musashi High Protein.</strong> Musashi includes it in its Informed Sport range, but we couldn’t find it on Informed Sport’s list.</li>
            <li><strong className="text-ink">Xplosiv Natural NZ Isolate.</strong> HASTA lists an Xplosiv NZ Isolate, but the flavours don’t fully match this tub.</li>
            <li>
              <strong className="text-ink">NZProtein.</strong> It publishes some lab results but doesn’t test every batch. Our <Link href="/articles/nz-protein-powder-buying-guide/" data-cta="tested_guide" className="link">protein powder guide</Link> covers what they show.
            </li>
          </ul>
          <p className={p}>
            Being left out doesn’t mean a powder failed a test. If you’re never drug-tested, see <Link href="/supplement-prices/whey-protein/" data-cta="tested_whey" className="link">every whey protein we compare</Link>.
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
            Sources: <a href="https://sport.wetestyoutrust.com/about/sport-vs-choice" {...ext}>Informed Sport vs Informed Choice</a>,{' '}
            <a href="https://hasta.org.au/certified/supplement-testing/" {...ext}>HASTA supplement testing</a> and{' '}
            <a href="https://drugfreesport.org.nz/supplements/" {...ext}>Drug Free Sport NZ</a>.
          </p>
          <p className="mt-8 text-lg text-gray-700">
            Know a tested protein we missed? <a href="mailto:info@6pack.co.nz?subject=Tested%20protein" data-cta="tested_report" className="link">Email us</a> and we’ll check it.
          </p>
        </div>
      </div>
    </>
  );
}
