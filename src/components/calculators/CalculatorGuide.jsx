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

const linkClass = 'link inline-block py-1';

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
        <div className="wrap pb-6">
          <div className="border-t-2 border-ink">
            {guide.sections.map((section) => (
              <section key={section.heading} className="grid gap-2 border-b border-gray-200 py-8 md:grid-cols-[1fr_2fr] md:gap-8">
                <h2 className="text-2xl font-extrabold leading-tight">{section.heading}</h2>
                <div className="min-w-0 max-w-2xl">
                  <p className="text-lg leading-relaxed text-gray-700">{section.body}</p>
                  {section.table && (
                    <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label={section.heading}>
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b-2 border-ink">
                            {section.table.head.map((cell, i) => (
                              <th key={i} scope="col" className="py-2 pr-4 font-bold">{cell}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]} className="border-b border-gray-200">
                              {row.map((cell, i) => (
                                i === 0
                                  ? <th key={i} scope="row" className="whitespace-nowrap py-2 pr-4 font-bold">{cell}</th>
                                  : <td key={i} className="py-2 pr-4 text-gray-700">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {guide.faqs?.length > 0 && (
        <div className="wrap py-10">
          <h2 className="section-title">Common questions</h2>
          <div className="mt-5 border-t-2 border-ink">
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="grid gap-2 border-b border-gray-200 py-5 md:grid-cols-[1fr_2fr] md:gap-8">
                <h3 className="text-lg font-bold leading-snug">{faq.question}</h3>
                <p className="max-w-2xl leading-relaxed text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="wrap grid gap-10 pb-20 pt-4 md:grid-cols-[1fr_2fr] md:gap-8">
        {guide.relatedCalculators?.length > 0 && (
          <div>
            <h2 className="mb-2 text-xl font-bold">Other calculators</h2>
            <ul>
              {guide.relatedCalculators.map((calc) => (
                <li key={calc}>
                  <Link href={`/calculators/${calc}/`} className={linkClass}>{calculatorNames[calc]}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h2 className="mb-2 text-xl font-bold">Read next</h2>
          <ul>
            <li>
              <Link href="/workout-planner/" data-cta="calculator_planner" className={linkClass}>Build a free 8-week workout plan</Link>
            </li>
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
    </>
  );
}
