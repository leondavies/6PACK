import Link from 'next/link';
import SEO from '../../components/SEO';
import PageHeader from '../../components/PageHeader';
import WorkoutPlanner from '../../components/planner/WorkoutPlanner';
import { emailEnabled } from '../../utils/mailer';
import { generateFAQSchema, generateToolSchema } from '../../utils/seo-enhanced';

const url = 'https://www.6pack.co.nz/workout-planner/';
const title = 'Free Workout Planner NZ: Build Your Own Plan';
const description =
  'Answer a few questions and get a free 8-week workout plan for home or the gym. Choose your goal, days and equipment, swap exercises and print it. No sign-up.';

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

// Shown on the page and reused for the FAQPage schema
const faqs = [
  {
    question: 'Is the workout planner free?',
    answer: 'Yes. You get the whole plan without paying, signing up or giving an email address.',
  },
  {
    question: 'Do I need a gym?',
    answer: 'No. Choose “No gym gear” and the plan uses bodyweight exercises and a backpack you can fill with books or water bottles. There are also versions for dumbbells and for a full gym.',
  },
  {
    question: 'How many days a week should I train?',
    answer: 'Pick the number you can keep up in a busy week. Two or three full-body days suit most beginners. Four or five days make it easier to fit in more sets if you have been training for a while.',
  },
  {
    question: 'Will this plan give me a six pack?',
    answer: 'It builds the muscle, including your abs if you choose them as extra work. Whether you can see them depends mostly on your body fat, which comes down to food.',
  },
  {
    question: 'What do I do after eight weeks?',
    answer: 'Come back and build another one. Move up a level if you have earned it, or keep the same plan and swap a few exercises if it is still working.',
  },
  {
    question: 'Do you keep my answers?',
    answer: 'Your plan is saved in your own browser. If you ask us to email it, we use your answers to build that email. If you accept analytics cookies, we also record choices such as your goal, days and equipment, without your name, to see what people want. We never record your answers to the safety questions or the movements you leave out.',
  },
];

export default function WorkoutPlannerPage() {
  return (
    <>
      <SEO
        structuredData={{
          additional: [
            generateToolSchema({ name: '6Pack NZ Workout Planner', description, url: '/workout-planner/' }),
            generateFAQSchema(faqs),
          ],
        }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Workout planner', url: '/workout-planner/' },
        ]}
      />

      <div className="print:hidden">
        <PageHeader
          title="Workout planner"
          intro="Answer nine quick questions and get an 8-week plan that fits your week and your gear. It’s free, with no sign-up."
        />
      </div>

      {/* Decided at build time, so adding the Brevo settings needs a redeploy */}
      <WorkoutPlanner canEmail={emailEnabled()} />

      <div className="print:hidden">
        <section className="wrap pb-14">
          <div className="grid gap-10 border-t-2 border-ink pt-12 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">How it works</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-gray-700">
              <p>
                There is no AI here. The planner follows fixed rules, so the same answers always give the same plan. Two or
                three days gives you full-body sessions. Four or more splits the week into upper and lower body.
              </p>
              <p>
                It picks a main lift for each area first, then adds your extra focus, then fills the time you have left. Short
                sessions drop the small exercises, not the big ones.
              </p>
              <p>
                The American College of Sports Medicine’s{' '}
                <a href="https://acsm.org/resistance-training-guidelines-update-2026/" rel="noopener" className="link">2026 summary</a>{' '}
                suggests about 10 sets a week per muscle group for growth. Your plan shows how many you get, and says so if
                it falls short.
              </p>
            </div>
          </div>
          <div>
            <h2 className="section-title">What it can’t do</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-gray-700">
              <p>
                It can’t watch you lift, fix your technique or work around an injury. If you are new to weights, a session or
                two with a trainer is money well spent.
              </p>
              <p>
                It is general information, not medical advice. Read the full{' '}
                <Link href="/disclaimer/" className="link">disclaimer</Link>.
              </p>
              <p>
                Want one body part only? See the <Link href="/workouts/" className="link">chest, leg and core workouts</Link>.
                Training for visible abs? Start with the{' '}
                <Link href="/how-to-get-a-six-pack/" className="link">six pack guide</Link>, or try the{' '}
                <Link href="/six-pack-program/" data-cta="planner_program" className="link">free first week</Link> of our 12-week program.
              </p>
            </div>
          </div>
          </div>
        </section>

        <section className="wrap pb-20">
          <h2 className="section-title">Common questions</h2>
          <dl className="mt-6 border-t-2 border-ink">
            {faqs.map((faq) => (
              <div key={faq.question} className="grid gap-2 border-b border-gray-200 py-5 md:grid-cols-[1fr_2fr] md:gap-8">
                <dt className="text-lg font-bold leading-snug">{faq.question}</dt>
                <dd className="max-w-2xl leading-relaxed text-gray-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
