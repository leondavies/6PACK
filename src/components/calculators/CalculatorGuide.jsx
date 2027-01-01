import Link from 'next/link';
import { articles } from '../../data/products';
import { FAQPageSchema } from '../SEO';

const calculatorNames = {
  bmi: 'BMI calculator',
  bmr: 'BMR and TDEE calculator',
  macro: 'Macro calculator',
  'body-fat': 'Body fat calculator',
  'one-rep-max': '1RM calculator',
  'ideal-weight': 'Ideal weight calculator',
};

const linkClass = 'text-primary-600 hover:text-primary-700 hover:underline';

// Educational sections, FAQ (with schema) and related links below a calculator.
// Used by the main calculator pages and the landing pages. Keep this a server
// component: it imports every article, which must stay out of the client bundle.
export default function CalculatorGuide({ guide }) {
  const relatedArticles = (guide.relatedArticles || [])
    .map((slug) => articles.find((a) => a.slug === slug))
    .filter(Boolean);

  return (
    <>
      <FAQPageSchema faqs={guide.faqs} />

      {guide.sections?.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
      )}

      {guide.faqs?.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guide.relatedCalculators?.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Related calculators</h2>
              <ul className="space-y-2">
                {guide.relatedCalculators.map((calc) => (
                  <li key={calc}>
                    <Link href={`/calculators/${calc}/`} className={linkClass}>{calculatorNames[calc]}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Related reading</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/how-to-get-a-six-pack/" className={linkClass}>How to get a six pack</Link>
              </li>
              {relatedArticles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/articles/${article.slug}/`} className={linkClass}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
