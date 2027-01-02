import Link from 'next/link';
import { Mark } from './Logo';

const columns = [
  {
    title: 'Train and eat',
    links: [
      ['/how-to-get-a-six-pack/', 'How to get a six pack'],
      ['/workout-planner/', 'Workout planner'],
      ['/six-pack-program/', '12-week program'],
      ['/workouts/', 'Workouts'],
      ['/articles/', 'Articles'],
      ['/supplement-prices/', 'Supplement prices'],
      ['/gym-finder/', 'Gym finder'],
    ],
  },
  {
    title: 'Calculators',
    links: [
      ['/calculators/body-fat/', 'Body fat'],
      ['/calculators/macro/', 'Macros'],
      ['/calculators/bmr/tdee-calculator/', 'TDEE'],
      ['/calculators/one-rep-max/', 'One rep max'],
      ['/calculators/bmi/', 'BMI'],
      ['/calculators/ideal-weight/', 'Ideal weight'],
    ],
  },
  {
    title: '6Pack',
    links: [
      ['/about/', 'About'],
      ['/contact/', 'Contact'],
      ['https://facebook.com/6pack.co.nz', 'Facebook'],
      ['https://instagram.com/6pack_nz', 'Instagram'],
      ['https://twitter.com/6pack_nz', 'Twitter'],
    ],
  },
];

const legal = [
  ['/privacy/', 'Privacy'],
  ['/terms/', 'Terms'],
  ['/disclaimer/', 'Disclaimer'],
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white print:hidden">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Mark className="h-12 w-auto text-primary-500" />
          <p className="mt-5 max-w-xs text-gray-300">
            Free calculators, workouts and straight answers on getting lean, for New Zealand.
          </p>
        </div>
        {columns.map(({ title, links }) => (
          <div key={title}>
            <h2 className="mb-3 text-xl font-bold">{title}</h2>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-block py-1 text-gray-300 hover:text-white hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-700 py-6 text-sm text-gray-300">
        <span className="mr-auto">© {new Date().getFullYear()} 6Pack.co.nz</span>
        {legal.map(([href, label]) => (
          <Link key={href} href={href} className="hover:text-white hover:underline">{label}</Link>
        ))}
        </div>
      </div>
    </footer>
  );
}
