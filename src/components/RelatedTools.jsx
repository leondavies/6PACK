import Link from 'next/link';

const tools = {
  sixPack: { href: '/how-to-get-a-six-pack/', label: 'How to get a six pack', text: 'The body fat, food and training you need.' },
  bodyFat: { href: '/calculators/body-fat/', label: 'Body fat calculator', text: 'Estimate your body fat with a tape measure.' },
  tdee: { href: '/calculators/bmr/tdee-calculator/', label: 'TDEE calculator', text: 'Find your daily maintenance calories.' },
  macroLoss: { href: '/calculators/macro/weight-loss/', label: 'Fat-loss macro calculator', text: 'Get calorie and protein targets for a cut.' },
  macroGain: { href: '/calculators/macro/muscle-gain/', label: 'Muscle-gain macro calculator', text: 'Get calorie and protein targets for a bulk.' },
  macro: { href: '/calculators/macro/', label: 'Macro calculator', text: 'Set your protein, carbs and fat.' },
  oneRepMax: { href: '/calculators/one-rep-max/', label: '1RM calculator', text: 'Estimate your max and training weights.' },
  core: { href: '/workouts/core/', label: 'Core and abs workouts', text: 'Home and gym routines for every level.' },
  workouts: { href: '/workouts/', label: 'Workout guides', text: 'Chest, legs and core routines.' },
  gyms: { href: '/gym-finder/', label: 'NZ gym finder', text: 'Find a gym near you.' },
};

const byCategory = {
  'Muscle Building': ['macroGain', 'oneRepMax', 'workouts'],
  'Weight Loss': ['sixPack', 'tdee', 'macroLoss'],
  'Strength Training': ['oneRepMax', 'workouts', 'gyms'],
  Nutrition: ['macro', 'tdee', 'sixPack'],
  'Cardio & HIIT': ['tdee', 'sixPack', 'core'],
  'Recovery & Wellness': ['workouts', 'tdee', 'gyms'],
};

// Links from an article to the most relevant tools for its category.
export default function RelatedTools({ category }) {
  const keys = byCategory[category] || ['sixPack', 'bodyFat', 'core'];
  return (
    <aside className="my-12 border-t-2 border-ink pt-5" aria-label="Related tools">
      <h2 className="text-2xl font-extrabold">Put it to use</h2>
      <ul className="mt-2">
        {keys.map((key) => (
          <li key={key} className="border-b border-gray-200">
            <Link href={tools[key].href} className="group block py-4 sm:flex sm:items-baseline sm:gap-6">
              <span className="block text-lg font-bold group-hover:text-primary-700 sm:w-72 sm:flex-shrink-0">{tools[key].label}</span>
              <span className="block text-gray-700">{tools[key].text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
