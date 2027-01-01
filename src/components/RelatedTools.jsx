import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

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
    <aside className="my-10" aria-label="Related tools">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Put this into practice</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {keys.map((key) => (
          <Link key={key} href={tools[key].href} className="rounded-lg border border-gray-200 p-5 hover:border-primary-500 transition-colors">
            <span className="flex items-center font-semibold text-gray-900">
              {tools[key].label}
              <ArrowRight className="ml-1 text-primary-600" size={16} />
            </span>
            <span className="mt-1 block text-sm text-gray-600">{tools[key].text}</span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
