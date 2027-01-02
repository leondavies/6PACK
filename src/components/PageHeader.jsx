import Link from 'next/link';

// Plain page heading used by every inner page. `back` is an optional
// { href, label } link to the parent page.
export default function PageHeader({ title, intro, back }) {
  return (
    <div className="wrap pb-8 pt-8 sm:pb-10 sm:pt-12">
      {back && (
        <Link href={back.href} className="mb-4 inline-block py-1 font-medium text-gray-600 hover:text-primary-700">
          ← {back.label}
        </Link>
      )}
      <h1 className="display max-w-4xl text-5xl sm:text-7xl">{title}</h1>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">{intro}</p>}
    </div>
  );
}
