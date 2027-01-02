import Link from 'next/link';
import SEO from '../../components/SEO';
import PageHeader from '../../components/PageHeader';
import ProgramSignup from '../../components/program/ProgramSignup';
import { week1 } from '../../data/programWeek1';
import { exercises } from '../../data/exercises';
import { programEnabled } from '../../utils/mailer';
import { generateFAQSchema } from '../../utils/seo-enhanced';

const url = 'https://www.6pack.co.nz/six-pack-program/';
const title = '12-Week Six Pack Program NZ: Try Week 1 Free';
const description =
  'A 12-week six pack program for the gym or home, with a food plan built on normal NZ food. See what’s in it and do the whole first week free.';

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
    question: 'Will I have a six pack after 12 weeks?',
    answer: 'Maybe. It depends mostly on how much body fat you start with. An 85 kg man at 15% body fat could get there in 4 to 7 weeks. At 25% it’s more like 16 to 32 weeks, so 12 weeks would be a good first block.',
  },
  {
    question: 'How much will it cost?',
    answer: 'The plan is $39, paid once, with no subscription. It isn’t on sale yet.',
  },
  {
    question: 'Has a trainer checked it?',
    answer: 'Not yet. We won’t sell it until a registered NZ exercise professional has been through the whole program.',
  },
  {
    question: 'Do I need a gym?',
    answer: 'No. There’s a full home version. You need a strong backpack to load with books or water bottles, a sturdy chair, a towel and a smooth floor.',
  },
  {
    question: 'How is it different from the free workout planner?',
    answer: 'The planner builds you an 8-week training plan, and it stays free. This program covers 12 weeks, changes the exercises every four, and adds meals, a food plan and space to track everything.',
  },
];

const included = [
  ['Training', '36 sessions over 12 weeks, three a week and about 50 minutes each. Gym and home versions of every one.'],
  ['Exercise guide', 'How to do each exercise, and an easier swap for the harder ones.'],
  ['Food plan', '20 meals and snacks with calories and protein worked out from New Zealand food data. Includes a sample week.'],
  ['Tracker', 'Space to write down every weight, rep and weekly check-in.'],
  ['When it stalls', 'What to change if your weight stops moving, your lifts drop or you miss a week.'],
];

const stopIf = [
  'you’re under 18, pregnant or recently had a baby',
  'you have a heart condition, uncontrolled high blood pressure, diabetes or kidney disease',
  'you get chest pain, dizziness or fainting',
  'you have an injury that exercise makes worse',
  'you have or have had an eating disorder, or your BMI is under 18.5',
];

const find = (name) => exercises.find((exercise) => exercise.name === name);

function Session({ day, letter, items }) {
  return (
    <div>
      <h4 className="text-xl font-bold">Session {letter}: {day}</h4>
      <table className="mt-3 w-full border-t-2 border-ink text-left">
        <thead>
          <tr className="border-b border-gray-300 text-sm text-gray-700">
            <th scope="col" className="py-2 pr-3 font-medium">Exercise</th>
            <th scope="col" className="w-28 py-2 pr-3 font-medium">Sets and reps</th>
            <th scope="col" className="w-16 py-2 font-medium">Rest</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ name, reps, rest }) => {
            const { cue, side } = find(name);
            return (
              <tr key={name} className="border-b border-gray-200 align-top">
                <th scope="row" className="py-3 pr-3 font-normal">
                  <span className="block font-bold">{name}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-gray-700">{cue}</span>
                </th>
                <td className="py-3 pr-3">2 × {reps}{side && <span className="block text-sm text-gray-700">each side</span>}</td>
                <td className="whitespace-nowrap py-3">{rest} sec</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Week({ id, heading, intro, sessions }) {
  return (
    <div className="mt-10">
      <h3 id={id} className="scroll-mt-24 text-2xl font-extrabold">{heading}</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">{intro}</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-3 lg:gap-8">
        {sessions.map((session, i) => <Session key={session.day} letter={'ABC'[i]} {...session} />)}
      </div>
    </div>
  );
}

export default function SixPackProgramPage() {
  // Decided at build time, so adding the Brevo settings needs a redeploy
  const canSignUp = programEnabled();

  return (
    <>
      <SEO
        structuredData={{ additional: [generateFAQSchema(faqs)] }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Six pack program', url: '/six-pack-program/' },
        ]}
      />

      <PageHeader
        title="12-week six pack program"
        intro="Three sessions a week, in a gym or at home, with a food plan built on normal NZ food. Do the whole first week free, right here."
      />

      <div className="wrap pb-20">
        <p className="max-w-2xl border-l-4 border-ink pl-4 leading-relaxed">
          <strong>It’s written, but it’s not on sale yet.</strong> No trainer has checked it so far. We want a registered NZ
          exercise professional to go through it first.{canSignUp && <> <a href="#tell-me" className="link">Get an email when it’s ready</a>.</>}
        </p>
        <p className="mt-6 flex flex-wrap gap-3">
          <a href="#gym" data-cta="program_week1_gym" className="btn">Free gym week</a>
          <a href="#home" data-cta="program_week1_home" className="btn">Free home week</a>
        </p>

        <section className="mt-14 grid gap-10 border-t-2 border-ink pt-10 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">What you get</h2>
            <dl className="mt-4">
              {included.map(([name, text]) => (
                <div key={name} className="border-b border-gray-200 py-4">
                  <dt className="text-lg font-bold">{name}</dt>
                  <dd className="mt-1 leading-relaxed text-gray-700">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 leading-relaxed">It’ll be a PDF you can print or keep on your phone. We plan to charge $39, once.</p>
          </div>
          <div>
            <h2 className="section-title">Will it work in 12 weeks?</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-gray-700">
              <p>
                For some people. Abs usually show at about 10–12% body fat for men and 16–19% for women, so your starting point
                matters more than any exercise.
              </p>
              <p>
                If you’re well above that, expect to finish leaner and stronger, but not with a full six pack. You’d need
                another block. Our <Link href="/how-to-get-a-six-pack/" className="link">six pack guide</Link> shows how long
                it takes from each starting point.
              </p>
              <p>
                Not sure where you are? Try the <Link href="/calculators/body-fat/" className="link">body fat calculator</Link>.
              </p>
            </div>
            <h3 className="mt-8 text-xl font-bold">How the 12 weeks run</h3>
            <ul className="mt-3 space-y-2 leading-relaxed text-gray-700">
              <li><strong className="text-ink">Weeks 1–4, learn.</strong> Simple exercises, well short of your limit.</li>
              <li><strong className="text-ink">Weeks 5–8, build.</strong> New exercises and harder sets.</li>
              <li><strong className="text-ink">Weeks 9–12, push.</strong> Heavier weights or tougher versions.</li>
            </ul>
            <p className="mt-3 leading-relaxed text-gray-700">Each block starts with an easier week.</p>
          </div>
        </section>

        <section className="mt-14 border-t-2 border-ink pt-10">
          <h2 className="section-title">Week 1, free</h2>
          <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-gray-700">
            <p>
              Warm up for five minutes, including two easy sets of your first exercise. Then do <strong className="text-ink">two
              sets</strong> of everything. Pick a weight that leaves you able to do about three more good reps.
            </p>
            <p>On two or three other days, walk for 20 to 30 minutes. Leave at least a day between sessions.</p>
          </div>
          <div className="mt-6 max-w-2xl bg-gray-100 p-5">
            <h3 className="text-lg font-bold">Talk to your doctor first if</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
              {stopIf.map((reason) => <li key={reason}>{reason}.</li>)}
            </ul>
            <p className="mt-3 leading-relaxed">
              Stop if you feel chest pain, faintness or sharp pain. This is general information, not medical advice. Read
              the <Link href="/disclaimer/" className="link">disclaimer</Link>.
            </p>
          </div>

          <Week id="gym" heading="At the gym" intro="Most gyms have all of this. Ask the staff to show you a machine if you haven’t used it before." sessions={week1.gym} />
          <Week id="home" heading="At home" intro="Load a strong backpack with books or full drink bottles. Check the straps and zips, and make sure your chair can’t slide." sessions={week1.home} />

          <p className="mt-10 max-w-2xl leading-relaxed">
            Want to keep going now? The <Link href="/workout-planner/" data-cta="program_planner" className="link">workout planner</Link> builds
            a free 8-week plan around your days and gear.
          </p>
        </section>

        {canSignUp && <div className="mt-14"><ProgramSignup /></div>}

        <section className="mt-14">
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
