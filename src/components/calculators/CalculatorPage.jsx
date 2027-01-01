import Link from 'next/link';
import { calculatorGuides } from '../../data/calculatorGuides';
import { calculatorLandingPages } from '../../data/calculatorLandingPages';
import { CalculatorSEO } from '../SEO';
import CalculatorGuide from './CalculatorGuide';
import CalculatorHero from './CalculatorHero';

// Shared layout for the six main calculator pages. `id` is the route segment
// and the key into calculatorGuides and calculatorLandingPages; `children` is
// the interactive widget.
export default function CalculatorPage({ id, title, subtitle, badges, children }) {
  const url = `/calculators/${id}/`;
  const variants = calculatorLandingPages[id] || [];

  return (
    <>
      <CalculatorSEO
        calculator={{ name: title, description: subtitle, url, image: 'https://www.6pack.co.nz/og-image.jpg' }}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Calculators', url: '/calculators/' },
          { name: title, url },
        ]}
      />
      <div className="min-h-screen bg-gray-50">
        <CalculatorHero title={title} subtitle={subtitle} badges={badges} />
        {children}

        {variants.length > 0 && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Specialised calculators</h2>
            <ul className="space-y-2">
              {variants.map((variant) => (
                <li key={variant.slug}>
                  <Link href={`${url}${variant.slug}/`} className="text-primary-600 hover:text-primary-700 hover:underline">
                    {variant.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <CalculatorGuide guide={calculatorGuides[id]} />
      </div>
    </>
  );
}
