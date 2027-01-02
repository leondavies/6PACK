import Link from 'next/link';
import SEO, { FAQPageSchema } from '../../components/SEO';
import CalculatorHero from '../../components/calculators/CalculatorHero';
import MedicalDisclaimer from '../../components/MedicalDisclaimer';

const url = 'https://www.6pack.co.nz/how-to-get-a-six-pack/';
const title = 'How to Get a Six Pack: NZ Guide to Visible Abs';
const description =
  'How to get a six pack: the body fat you need, how long it takes from your starting point, what to eat with normal NZ food, and a simple weekly ab plan.';
const published = '2027-01-01';

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: 'article',
    publishedTime: published,
    siteName: '6Pack NZ',
    locale: 'en_NZ',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

// 85 kg man, goal 12% body fat, no lean mass lost:
// goal weight = 85 × (1 − start) ÷ 0.88; weeks = loss ÷ 0.8 to loss ÷ 0.4.
const timeline = [
  { start: '15%', lose: '3 kg', weeks: '4–7 weeks' },
  { start: '20%', lose: '8 kg', weeks: '10–19 weeks' },
  { start: '25%', lose: '13 kg', weeks: '16–32 weeks' },
  { start: '30%', lose: '17 kg', weeks: '22–44 weeks' },
];

const bodyFat = [
  { look: 'Clear six pack', men: '10–12%', women: '16–19%' },
  { look: 'Upper abs and outline', men: '13–15%', women: '20–22%' },
  { look: 'Flat stomach, little definition', men: '16–19%', women: '23–26%' },
  { look: 'Abs not visible', men: '20%+', women: '27%+' },
];

const week = [
  { day: 'Monday', plan: 'Full-body weights, then hanging knee raises 3 × 8–12' },
  { day: 'Tuesday', plan: '30–45 minute walk' },
  { day: 'Wednesday', plan: 'Full-body weights, then cable or weighted crunches 3 × 10–15' },
  { day: 'Thursday', plan: '30–45 minute walk' },
  { day: 'Friday', plan: 'Full-body weights, then ab wheel or plank 3 sets' },
  { day: 'Weekend', plan: 'One longer walk, hike, swim or ride, plus one full rest day' },
];

const faqs = [
  {
    question: 'How long does it take to get a six pack?',
    answer:
      'It depends mostly on your starting body fat. At a sensible rate of fat loss, a man at 20% body fat might need roughly 10 to 19 weeks, and a man at 30% closer to 5 to 10 months. If you are already lean, it can take a month or two.',
  },
  {
    question: 'Can I get abs by doing sit-ups every day?',
    answer:
      'No. Sit-ups build the muscle underneath, but they do not burn the fat on top of it. In a six-week trial, people who did ab exercises five days a week did not lose belly fat. You need an overall calorie deficit.',
  },
  {
    question: 'What body fat percentage do you need for a six pack?',
    answer:
      'Roughly 10–12% for men and 16–19% for women for a clear six pack, with an outline often visible a few percent higher. Genetics and muscle size shift these numbers.',
  },
  {
    question: 'Can women get a six pack safely?',
    answer:
      'Many can, but women need more body fat than men to stay healthy. If your periods become irregular or stop, or you feel constantly cold, tired or low, eat more and see your GP.',
  },
  {
    question: 'Can I get a six pack at home without a gym?',
    answer:
      'Yes. Fat loss comes mainly from your diet, and push-ups, squats, lunges, rows, planks and leg raises can build muscle at home. Keep making the exercises harder as you get stronger.',
  },
  {
    question: 'Do I need supplements to get abs?',
    answer:
      'No. Protein powder is a convenient food, not a requirement, and fat burners are not worth your money. Spend it on food you enjoy that fits your calories.',
  },
];

const A = ({ href, children }) => (
  <Link href={href} data-cta="guide_link" className="link">
    {children}
  </Link>
);

function Table({ caption, head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table>
        <caption className="text-left text-sm text-gray-600 mb-2">{caption}</caption>
        <thead>
          <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SixPackGuidePage() {
  return (
    <>
      <SEO
        structuredData={{
          type: 'Article',
          data: {
            headline: title,
            description,
            image: 'https://www.6pack.co.nz/og-image.jpg',
            datePublished: published,
            dateModified: published,
            author: { '@type': 'Organization', name: '6Pack NZ', url: 'https://www.6pack.co.nz/' },
            publisher: {
              '@type': 'Organization',
              name: '6Pack NZ',
              logo: { '@type': 'ImageObject', url: 'https://www.6pack.co.nz/og-image.jpg' },
            },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
          },
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'How to Get a Six Pack', url: '/how-to-get-a-six-pack/' },
        ]}
      />
      <FAQPageSchema faqs={faqs} />

      <div>
        <CalculatorHero
          title="How to Get a Six Pack"
          subtitle="The body fat you need, how long it will take you, and a simple plan that works with normal Kiwi food."
          backHref="/"
          backLabel="Home"
        />

        <div className="wrap py-10">
          <article className="prose prose-lg max-w-2xl">
            <p>
              <strong>To get a six pack, lower your body fat until your abs show, and build the muscle so there is
              something to see.</strong> For most men that means about 10–12% body fat, and for most women about
              16–19%. You get there with a moderate calorie deficit, enough protein, and weight training two to four
              times a week. Ab exercises help, but they cannot do the job alone.
            </p>

            <nav aria-label="On this page">
              <ul>
                <li><a href="#body-fat">What body fat do you need?</a></li>
                <li><a href="#how-long">How long will it take?</a></li>
                <li><a href="#eat">What to eat</a></li>
                <li><a href="#train">How to train</a></li>
                <li><a href="#mistakes">Common mistakes</a></li>
                <li><a href="#faq">Common questions</a></li>
              </ul>
            </nav>

            <h2 id="body-fat">What body fat do you need for abs?</h2>
            <p>
              Everyone has abdominal muscles. Whether you can see them depends mainly on how much fat sits over them.
              These ranges are a guide, not a rule, because people store fat in different places.
            </p>
            <Table
              caption="Approximate body fat and ab visibility"
              head={['What you see', 'Men', 'Women']}
              rows={bodyFat.map((r) => [r.look, r.men, r.women])}
            />
            <p>
              Find your starting point with the <A href="/calculators/body-fat/">body fat calculator</A>, or use the <A href="/calculators/body-fat/navy-method/">Navy tape-measure method</A>. You only need
              a tape measure. Home methods can be out by a few percentage points, so use the same method each time and
              watch the trend.
            </p>

            <h2 id="how-long">How long does it take to get a six pack?</h2>
            <p>
              A review of nutrition research for natural bodybuilders recommends losing about 0.5–1% of your bodyweight a
              week to hold on to muscle.<sup><a href="#sources">1</a></sup> Here is what that looks like for an 85 kg man
              aiming for 12% body fat.
            </p>
            <Table
              caption="Estimated time for an 85 kg man to reach 12% body fat, losing 0.4–0.8 kg a week without losing muscle"
              head={['Starting body fat', 'Fat to lose', 'Time']}
              rows={timeline.map((r) => [r.start, r.lose, r.weeks])}
            />
            <p>
              Real life is slower than the maths. Allow extra time for holidays, illness and weeks when nothing moves.
              If you have a lot to lose, work in blocks of 8–12 weeks with a couple of weeks at maintenance in between.
            </p>

            <h2 id="eat">What to eat for abs</h2>
            <h3>1. Set a moderate calorie deficit</h3>
            <p>
              Work out your maintenance calories with the <A href="/calculators/bmr/tdee-calculator/">TDEE calculator</A>,
              then eat about 10–20% less. For many people that is 300–500 calories a day, or roughly 1,250–2,100 kJ on an
              NZ food label. Weigh yourself a few mornings a week and use the average. If it has not moved after two to
              three weeks, trim a little more.
            </p>
            <h3>2. Get enough protein</h3>
            <p>
              Aim for at least 1.6 g of protein per kg of bodyweight a day. A meta-analysis of 49 trials found that muscle
              gains from extra protein levelled off around that point.<sup><a href="#sources">2</a></sup> A bit more can
              help with hunger while you are losing fat. The{' '}
              <A href="/calculators/macro/weight-loss/">weight-loss macro calculator</A> does the sums for you.
            </p>
            <h3>3. Use food you can buy anywhere in New Zealand</h3>
            <ul>
              <li><strong>Protein:</strong> eggs, chicken, lean mince, canned tuna, Greek yoghurt, cottage cheese, tofu, lentils</li>
              <li><strong>Carbs:</strong> oats, rice, kūmara, potatoes, wholegrain bread, fruit</li>
              <li><strong>Vegetables:</strong> whatever is in season, plus frozen mixed veg, which is cheap all year</li>
              <li><strong>Watch the extras:</strong> cooking oil, spreads, sauces, flat whites and beers add up without filling you up</li>
            </ul>
            <p>
              You can still have a pie or a few beers. Count them and keep your weekly average on track. For shopping
              ideas, see our <A href="/articles/new-world-vs-woolworths-vs-paknsave-best-nz-supermarket-gym-food/">NZ
              supermarket guide</A>.
            </p>

            <h2 id="train">How to train for a six pack</h2>
            <p>
              Ab exercises do not burn belly fat. In a six-week trial, people who trained their abs five days a week did
              not lose abdominal fat compared with those who did nothing, although their abs did get more
              endurance.<sup><a href="#sources">3</a></sup> So train your whole body, and treat abs like any other muscle:
              a few hard sets, two or three times a week, getting harder over time.
            </p>
            <Table
              caption="A simple week"
              head={['Day', 'Plan']}
              rows={week.map((r) => [r.day, r.plan])}
            />
            <ul>
              <li><strong>Full-body weights:</strong> one squat or lunge, one hinge such as a deadlift, one push and one pull, for 3 sets of 6–12</li>
              <li><strong>Abs:</strong> pick one exercise that bends your spine and one that resists movement, then add reps or weight over time</li>
              <li><strong>Walking:</strong> the easiest way to burn more energy without wrecking your recovery</li>
            </ul>
            <p>
              To get this as a full plan for your days and gear, use the free{' '}
              <A href="/workout-planner/">workout planner</A>. Or try the <A href="/six-pack-program/">free first week</A> of our
              12-week six pack program. For ab routines from beginner to advanced, at home or in the gym, use the{' '}
              <A href="/workouts/core/">core and abs workout guide</A>. If you want to train somewhere with weights, try
              the <A href="/gym-finder/">NZ gym finder</A>.
            </p>

            <h2 id="mistakes">Mistakes that keep abs hidden</h2>
            <ul>
              <li><strong>Only training abs.</strong> You build muscle that stays covered.</li>
              <li><strong>Cutting calories too hard.</strong> You lose muscle, get hungry and rebound.</li>
              <li><strong>Being strict on weekdays only.</strong> Two big weekend days can cancel five careful ones.</li>
              <li><strong>Skipping weights.</strong> Lifting tells your body to keep its muscle while you lose fat.</li>
              <li><strong>Sleeping badly.</strong> Poor sleep makes hunger and training harder to manage. Here is <A href="/articles/sleep-muscle-growth-ultimate-recovery-guide/">how sleep affects muscle</A>.</li>
              <li><strong>Trying to stay shredded all year.</strong> Most people feel and train better a few percent higher.</li>
            </ul>

            <h2>Is a six pack worth it?</h2>
            <p>
              A six pack is a look, not a health test. You can be fit and healthy without one. Very low body fat can
              affect your hormones, mood, sleep and bones. Stop and talk to your GP if your periods change, you feel
              constantly exhausted, or food is taking over your thoughts. The{' '}
              <a href="https://www.ed.org.nz" rel="noopener">Eating Disorders Association of New Zealand</a> offers support
              if you are worried about yourself or someone else.
            </p>

            <h2 id="faq">Common questions</h2>
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}

            <h2 id="sources">Sources</h2>
            <ol>
              <li>
                Helms ER, Aragon AA, Fitschen PJ. <a href="https://pubmed.ncbi.nlm.nih.gov/24864135/" rel="noopener">Evidence-based
                recommendations for natural bodybuilding contest preparation: nutrition and supplementation</a>. 2014.
              </li>
              <li>
                Morton RW, et al. <a href="https://pubmed.ncbi.nlm.nih.gov/28698222/" rel="noopener">Protein supplementation and
                resistance training-induced gains in muscle mass and strength</a>. 2018.
              </li>
              <li>
                Vispute SS, et al. <a href="https://pubmed.ncbi.nlm.nih.gov/21804427/" rel="noopener">The effect of abdominal
                exercise on abdominal fat</a>. 2011.
              </li>
            </ol>
          </article>

          <div className="mt-12">
            <MedicalDisclaimer calculatorType="guide" />
          </div>
        </div>
      </div>
    </>
  );
}
