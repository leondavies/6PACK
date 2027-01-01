import CalculatorGuide from './CalculatorGuide';
import CalculatorHero from './CalculatorHero';
import { CalculatorSEO } from '../SEO';

// Shared layout for every calculator landing page. Renders the hero, intro,
// the interactive calculator widget (passed as children), educational sections,
// FAQ (+ schema), and related links. Keeps each calculator's [variant]/page.jsx
// thin and consistent.
//
// Props:
//   page           - the variant data object from calculatorLandingPages
//   calculatorName - parent calculator label (e.g. "BMR Calculator")
//   basePath       - parent calculator path (e.g. "/calculators/bmr")
//   children       - the interactive calculator widget element
export default function CalculatorLandingTemplate({ page, calculatorName, basePath, children }) {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Calculators', url: '/calculators/' },
    { name: calculatorName, url: `${basePath}/` },
    { name: page.h1, url: `${basePath}/${page.slug}/` },
  ];

  return (
    <>
      <CalculatorSEO
        calculator={{
          name: page.h1,
          description: page.metaDescription,
          url: `${basePath}/${page.slug}/`,
          image: 'https://www.6pack.co.nz/og-image.jpg',
        }}
        breadcrumbs={breadcrumbs}
      />

      <div className="min-h-screen bg-gray-50">
        <CalculatorHero eyebrow="Free calculator" title={page.h1} subtitle={page.heroSubtitle} />

        {/* Intro */}
        {page.intro?.length > 0 && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
            <div className="prose prose-lg prose-gray max-w-none">
              {page.intro.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        )}

        {/* Interactive calculator widget */}
        {children}

        <CalculatorGuide guide={page} />
      </div>
    </>
  );
}
