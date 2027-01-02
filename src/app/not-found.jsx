import Link from 'next/link';
import PageHeader from '../components/PageHeader';

export const metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for could not be found. Try the calculators, workouts or articles instead.',
  robots: {
    index: false,
    follow: false,
  },
};

const pages = [
  ['/how-to-get-a-six-pack/', 'How to get a six pack'],
  ['/calculators/', 'Calculators'],
  ['/workouts/', 'Workouts'],
  ['/articles/', 'Articles'],
  ['/gym-finder/', 'Gym finder'],
];

export default function NotFound() {
  return (
    <>
      <PageHeader title="This page doesn’t exist" intro="The link may be old, or the address may have a typo. Try one of these." />
      <div className="wrap pb-20">
        <ul className="max-w-xl border-t-2 border-ink text-2xl font-bold">
          {pages.map(([href, label]) => (
            <li key={href} className="border-b border-gray-200">
              <Link href={href} className="block py-4 hover:text-primary-700">{label}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-gray-700">
          Followed a link on this site? <a href="mailto:info@6pack.co.nz" className="link">Email us</a> and we will fix it.
        </p>
      </div>
    </>
  );
}
