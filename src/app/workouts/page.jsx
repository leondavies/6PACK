import Link from 'next/link';
import PageHeader from '../../components/PageHeader';

export const metadata = {
  title: 'Complete Workout Programs NZ | Home Fitness Routines',
  description: 'Complete workout programs for New Zealanders. Build muscle at home with our chest, leg, and core workouts. Fitness routines for all levels - no gym required!',
  keywords: 'workout programs NZ, home workouts New Zealand, fitness routines, chest workout, leg workout, core workout, bodyweight exercises, home gym NZ',
  openGraph: {
    title: 'Complete Workout Programs | Home Fitness Routines',
    description: 'Chest, leg and core workouts for home or the gym, from beginner to advanced.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&fm=webp&q=85',
        width: 1200,
        height: 600,
        alt: 'Complete fitness workout programs',
      },
    ],
    url: 'https://www.6pack.co.nz/workouts/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Complete Workout Programs | 6Pack NZ',
    description: 'Chest, leg and core workouts for home or the gym, from beginner to advanced.',
    images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&fm=webp&q=85'],
  },
  alternates: {
    canonical: 'https://www.6pack.co.nz/workouts/',
  },
};

const workoutCategories = [
  {
    slug: 'chest',
    title: 'Chest',
    description: 'Push-ups you can scale from the wall to one arm, plus presses and dips if you have a gym.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=533&fit=crop&fm=webp&q=85',
  },
  {
    slug: 'legs',
    title: 'Legs',
    description: 'Squats, lunges and single-leg work, with home and gym versions of each session.',
    image: 'https://images.unsplash.com/photo-1554284126-aa88f22d8b74?w=800&h=533&fit=crop&fm=webp&q=85',
  },
  {
    slug: 'core',
    title: 'Core and abs',
    description: 'Planks, raises and rotation work. They build your abs. Your diet decides whether you see them.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=533&fit=crop&fm=webp&q=85',
  },
];

export default function WorkoutsIndex() {
  return (
    <>
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": "Complete Workout Programs",
            "description": "Chest, leg and core workouts for home and the gym",
            "url": "https://www.6pack.co.nz/workouts/",
            "publisher": {
              "@type": "Organization",
              "name": "6Pack",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.6pack.co.nz/logo.png"
              }
            },
            "hasPart": workoutCategories.map(workout => ({
              "@type": "Article",
              "name": workout.title,
              "description": workout.description,
              "url": `https://www.6pack.co.nz/workouts/${workout.slug}`,
              "image": workout.image
            }))
          }),
        }}
      />

      <PageHeader
        title="Workouts"
        intro="Pick a body part, say where you are training and choose your level. Every session lists sets, reps and rest."
      />

      <div className="wrap pb-20">
        <p className="mb-8 max-w-2xl text-lg">
          Want a full week instead? The <Link href="/workout-planner/" data-cta="workouts_planner" className="link">workout planner</Link> builds an 8-week
          plan around your days and gear. Or try the <Link href="/six-pack-program/" data-cta="workouts_program" className="link">free first week</Link>{' '}
          of our 12-week six pack program.
        </p>
        <ul className="border-t-2 border-ink">
          {workoutCategories.map((workout) => (
            <li key={workout.slug} className="border-b border-gray-200">
              <Link href={`/workouts/${workout.slug}/`} className="group grid gap-5 py-8 sm:grid-cols-[2fr_3fr] sm:items-center sm:gap-10">
                <img src={workout.image} alt="" className="aspect-[3/2] w-full object-cover" />
                <div>
                  <h2 className="display text-5xl group-hover:text-primary-700 sm:text-7xl">{workout.title}</h2>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-gray-700">{workout.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-2xl font-extrabold">Fitting them into a week</h2>
            <p className="mt-2 leading-relaxed text-gray-700">
              Train each area two or three times a week, with at least a day between sessions for the same muscles.
              The <Link href="/how-to-get-a-six-pack/#train" className="link">six pack guide</Link> has a sample week.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold">Choosing your weights</h2>
            <p className="mt-2 leading-relaxed text-gray-700">
              For the gym versions, put a recent set into the{' '}
              <Link href="/calculators/one-rep-max/" className="link">1RM calculator</Link> and it will suggest working
              weights.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
