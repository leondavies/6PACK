import Link from "next/link";
import { articles, fitnessCategories } from "../data/products";
import { calculators } from "../data/calculators";
import SEO from "../components/SEO";
import { generateFAQSchema } from "../utils/seo-enhanced";

// Enhanced metadata for Next.js App Router + our SEO system
export const metadata = {
  title: "6Pack NZ | Get a Six Pack: Free Calculators & Workouts",
  description: "How to get a six pack, the NZ way. Free body fat, macro, TDEE and BMI calculators, ab workouts, nutrition guides and a gym finder. No sign-up.",
  openGraph: {
    title: "6Pack NZ | Get a Six Pack: Free Calculators & Workouts",
    description: "How to get a six pack, the NZ way. Free body fat, macro, TDEE and BMI calculators, ab workouts, nutrition guides and a gym finder. No sign-up.",
    images: [{
      url: "https://www.6pack.co.nz/og-image.jpg",
      width: 1200,
      height: 630,
      alt: "6Pack NZ - New Zealand Fitness Platform",
    }],
    url: "https://www.6pack.co.nz",
    type: "website",
    siteName: "6Pack NZ",
    locale: "en_NZ",
  },
  twitter: {
    card: "summary_large_image",
    site: "@6pack_nz",
    creator: "@6pack_nz",
  },
  alternates: {
    canonical: "https://www.6pack.co.nz",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
}

// Shown on the page and reused for the FAQPage schema
const homeFaqs = [
  {
    question: "How do I get a six pack?",
    answer: "Lower your body fat with a moderate calorie deficit, eat enough protein, and lift weights two to four times a week. Abs usually show at around 10–12% body fat for men and 16–19% for women."
  },
  {
    question: "Are the calculators free?",
    answer: "Yes. Every calculator on 6Pack NZ is free, and you do not need an account."
  },
  {
    question: "How accurate are the calculators?",
    answer: "They use established formulas such as Mifflin-St Jeor and the U.S. Navy body fat method. All of them give estimates, so use the result as a starting point and adjust to what you see over a few weeks."
  },
  {
    question: "Which calculator should I start with?",
    answer: "For fat loss, use the body fat calculator to find your starting point, then the macro calculator to set your daily calories and protein. For strength, start with the 1RM calculator."
  },
  {
    question: "Do I need a gym?",
    answer: "No. The workout planner can build a plan with no gym gear, and our chest, leg and core guides all include home workouts. If you want a gym, the gym finder can show you what is nearby."
  }
];

// Same ranges as the table in the six pack guide
const abVisibility = [
  { look: 'Clear six pack', men: '10–12%', women: '16–19%' },
  { look: 'Upper abs and outline', men: '13–15%', women: '20–22%' },
  { look: 'Flat, not much definition', men: '16–19%', women: '23–26%' },
  { look: 'Abs not visible', men: '20%+', women: '27%+' },
];

function HomePage() {
  const categoryCounts = Object.fromEntries(
    fitnessCategories.map(({ name }) => [name, articles.filter(article => article.category === name).length])
  );
  const [lead, ...latest] = [...articles]
    .sort((a, b) => (b.updatedDate || b.publishDate).localeCompare(a.updatedDate || a.publishDate) || b.publishDate.localeCompare(a.publishDate))
    .slice(0, 6);

  return (
    <>
      {/* Structured Data for SEO */}
      <SEO
        structuredData={{
          additional: [
            generateFAQSchema(homeFaqs),
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "6Pack NZ Fitness Platform",
              "description": "Free calculators, workouts and nutrition guides for New Zealanders",
              "url": "https://www.6pack.co.nz",
              "applicationCategory": "HealthApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "NZD"
              },
              // AggregateRating removed - will be added when real user reviews are implemented
              "author": {
                "@type": "Organization",
                "name": "6Pack NZ"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              "name": "6Pack NZ Fitness Calculators",
              "description": "Free fitness calculators for health and wellness",
              "numberOfItems": 6,
              "itemListElement": [
                {
                  "@type": "SoftwareApplication",
                  "position": 1,
                  "name": "BMI Calculator",
                  "url": "https://www.6pack.co.nz/calculators/bmi/",
                  "applicationCategory": "HealthApplication"
                },
                {
                  "@type": "SoftwareApplication", 
                  "position": 2,
                  "name": "BMR Calculator",
                  "url": "https://www.6pack.co.nz/calculators/bmr/",
                  "applicationCategory": "HealthApplication"
                },
                {
                  "@type": "SoftwareApplication",
                  "position": 3,
                  "name": "Macro Calculator",
                  "url": "https://www.6pack.co.nz/calculators/macro/", 
                  "applicationCategory": "HealthApplication"
                },
                {
                  "@type": "SoftwareApplication",
                  "position": 4,
                  "name": "Body Fat Calculator",
                  "url": "https://www.6pack.co.nz/calculators/body-fat/",
                  "applicationCategory": "HealthApplication"
                },
                {
                  "@type": "SoftwareApplication",
                  "position": 5,
                  "name": "One Rep Max Calculator", 
                  "url": "https://www.6pack.co.nz/calculators/one-rep-max/",
                  "applicationCategory": "HealthApplication"
                },
                {
                  "@type": "SoftwareApplication",
                  "position": 6,
                  "name": "Ideal Weight Calculator",
                  "url": "https://www.6pack.co.nz/calculators/ideal-weight/",
                  "applicationCategory": "HealthApplication"
                }
              ]
            }
          ]
        }}
      />

      <section className="bg-primary-600 text-white">
        <div className="wrap grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-20">
          <div>
            <h1 className="display text-[5.25rem] leading-[0.86] sm:text-[8rem] lg:text-[9rem]">Get your six pack</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed sm:text-xl">
              Find out how lean you are, how much to eat and how to train. Free, no sign-up, and written for
              New Zealand.
            </p>
            <Link href="/how-to-get-a-six-pack/" data-cta="home_guide" className="mt-8 inline-block bg-white px-6 py-4 text-lg font-bold text-ink hover:bg-ink hover:text-white">
              Read the six pack guide
            </Link>
            <p className="mt-5 text-lg">
              Or <Link href="/workout-planner/" data-cta="home_hero_planner" className="font-bold underline decoration-2 underline-offset-4 hover:no-underline">build a free workout plan</Link>.
            </p>
          </div>

          {/* Six calculators, laid out as the logo: two columns, three rows */}
          <nav aria-label="Calculators" className="grid grid-cols-2 gap-2 sm:gap-3">
            {calculators.map((calc) => (
              <Link
                key={calc.id}
                href={`/calculators/${calc.id}/`}
                data-cta={`home_calculator_${calc.id}`}
                className="flex min-h-32 flex-col justify-between rounded-[18px] bg-ink p-4 hover:bg-white hover:text-ink sm:min-h-40 sm:p-5"
              >
                <span className="display text-2xl sm:text-4xl">{calc.short}</span>
                <span className="text-sm leading-snug sm:text-base">{calc.question}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2 className="section-title">When do abs show?</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-700">
            You already have abs. Body fat decides whether anyone can see them. These are rough ranges, because
            everyone stores fat differently.
          </p>
          <table className="mt-6 w-full text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-2 font-semibold">What you see</th>
                <th scope="col" className="py-2 font-semibold">Men</th>
                <th scope="col" className="py-2 font-semibold">Women</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {abVisibility.map((row, i) => (
                <tr key={row.look} className={`border-b border-gray-200 ${i === 0 ? 'font-bold text-primary-700' : ''}`}>
                  <td className="py-3 pr-3">{row.look}</td>
                  <td className="whitespace-nowrap py-3 pr-3">{row.men}</td>
                  <td className="whitespace-nowrap py-3">{row.women}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h2 className="section-title">What to do about it</h2>
          <ol className="mt-4 text-lg leading-relaxed text-gray-700">
            <li className="flex gap-5 border-b border-gray-200 py-5">
              <span className="display w-8 flex-shrink-0 text-5xl text-ink" aria-hidden="true">1</span>
              <p>Measure your waist and neck, then use the <Link href="/calculators/body-fat/" className="link">body fat calculator</Link> to see where you are starting from.</p>
            </li>
            <li className="flex gap-5 border-b border-gray-200 py-5">
              <span className="display w-8 flex-shrink-0 text-5xl text-ink" aria-hidden="true">2</span>
              <p>Get your daily calories and protein from the <Link href="/calculators/macro/weight-loss/" className="link">fat-loss macro calculator</Link>. Any Kiwi supermarket has what you need.</p>
            </li>
            <li className="flex gap-5 py-5">
              <span className="display w-8 flex-shrink-0 text-5xl text-ink" aria-hidden="true">3</span>
              <p>Lift two to four times a week. The <Link href="/workout-planner/" data-cta="home_steps_planner" className="link">workout planner</Link> builds you a plan for home or the gym.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="wrap pb-16 sm:pb-20">
        <div className="flex items-baseline justify-between border-t-2 border-ink pt-4">
          <h2 className="section-title">Worth arguing about</h2>
          <Link href="/articles/" className="link">All articles</Link>
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <Link href={`/articles/${lead.slug}/`} className="group">
            <img src={lead.image.replace(/w=\d+&h=\d+/, 'w=1200&h=800')} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <h3 className="display mt-5 text-4xl group-hover:text-primary-700 sm:text-5xl">{lead.title}</h3>
            <p className="mt-3 max-w-xl text-lg text-gray-700">{lead.excerpt}</p>
          </Link>
          <ul className="divide-y divide-gray-200 lg:-mt-5">
            {latest.map((article) => (
              <li key={article.id}>
                <Link href={`/articles/${article.slug}/`} className="group block py-5">
                  <h3 className="text-2xl font-bold leading-tight group-hover:text-primary-700">{article.title}</h3>
                  <p className="mt-1.5 text-gray-600">{article.category}, {article.readTime}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gray-100">
        <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="section-title">Train at home or the gym</h2>
            <ul className="mt-5 border-t-2 border-ink text-2xl font-bold">
              {[['chest', 'Chest'], ['legs', 'Legs'], ['core', 'Core and abs']].map(([slug, label]) => (
                <li key={slug} className="border-b border-gray-300">
                  <Link href={`/workouts/${slug}/`} className="flex justify-between py-4 hover:text-primary-700">
                    {label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-gray-700">
              Want the whole week planned? <Link href="/workout-planner/" data-cta="home_workouts_planner" className="link">Build a plan</Link>. Need somewhere to lift? <Link href="/gym-finder/" className="link">Find a gym near you</Link>.
            </p>
          </div>
          <div>
            <h2 className="section-title">Read by topic</h2>
            <ul className="mt-5 border-t-2 border-ink">
              {fitnessCategories.map((category) => (
                <li key={category.id} className="border-b border-gray-300">
                  <Link href={`/articles/?category=${category.slug}`} className="flex justify-between py-2.5 text-lg hover:text-primary-700">
                    {category.name}
                    <span className="tabular-nums text-gray-600">{categoryCounts[category.name]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-20">
        <h2 className="section-title">Common questions</h2>
        <dl className="mt-6 border-t-2 border-ink">
          {homeFaqs.map((faq) => (
            <div key={faq.question} className="grid gap-2 border-b border-gray-200 py-5 md:grid-cols-[1fr_2fr] md:gap-8">
              <dt className="text-lg font-bold leading-snug">{faq.question}</dt>
              <dd className="max-w-2xl leading-relaxed text-gray-700">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}

export default HomePage;
