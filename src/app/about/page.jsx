import Link from 'next/link';
import PageHeader from '../../components/PageHeader';

export const metadata = {
  title: 'About Us',
  description: 'What 6Pack NZ is: free fitness calculators, workouts and articles for New Zealanders, plus a gym finder. No sign-up and no paid plans.',
  alternates: {
    canonical: 'https://www.6pack.co.nz/about/',
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About 6Pack"
        intro="A New Zealand fitness site about getting lean, getting strong and not being sold rubbish along the way."
      />
      <div className="wrap pb-20 pt-4">
        <div className="prose prose-lg max-w-2xl">
          <h2 className="!mt-0">What is here</h2>
          <p>
            Six <Link href="/calculators/">calculators</Link> for body fat, macros, calories, strength and weight.
            Home and gym <Link href="/workouts/">workouts</Link> for chest, legs and core.{' '}
            <Link href="/articles/">Articles</Link> on food, training and recovery, and a{' '}
            <Link href="/gym-finder/">gym finder</Link> that covers New Zealand. The{' '}
            <Link href="/how-to-get-a-six-pack/">six pack guide</Link> ties it together.
          </p>
          <h2>What it costs</h2>
          <p>Nothing. There are no accounts and no paid plans.</p>
          <h2>Where the numbers come from</h2>
          <p>
            The calculators use published formulas, such as Mifflin-St Jeor for calories and the U.S. Navy method for
            body fat. They give estimates, and each page explains its limits. Our newer articles link to the research
            behind their main claims.
          </p>
          <h2>When we get it wrong</h2>
          <p>
            <Link href="/contact/">Tell us</Link> and we will look into it. Nothing here replaces advice from your GP,
            so please read the <Link href="/disclaimer/">disclaimer</Link> too.
          </p>
        </div>
      </div>
    </>
  );
}
