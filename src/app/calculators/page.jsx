import Link from "next/link";
import PageHeader from "../../components/PageHeader";
import { calculators } from "../../data/calculators";

export const metadata = {
  title: "Free Fitness Calculators NZ: BMI, TDEE, Macros & More",
  description: "Six free fitness calculators for New Zealanders: BMI, BMR and TDEE, macros, body fat, one rep max and ideal weight. No sign-up needed.",
  keywords: "fitness calculators, BMI calculator, BMR calculator, body fat calculator, macro calculator, 1RM calculator, ideal weight calculator",
  openGraph: {
    title: "Free Fitness Calculators | BMI, BMR, Body Fat & Macro Calculators",
    description: "Use our free fitness calculators. Work out BMI, BMR, body fat percentage, macros, and more.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop&fm=webp&q=85",
        width: 1200,
        height: 630,
        alt: "Fitness Calculators",
      },
    ],
    url: "https://www.6pack.co.nz/calculators/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Fitness Calculators | BMI, BMR, Body Fat & Macro Calculators",
    description: "Use our free fitness calculators. Work out BMI, BMR, body fat percentage, macros, and more.",
    images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=630&fit=crop&fm=webp&q=85"],
  },
  alternates: {
    canonical: "https://www.6pack.co.nz/calculators/",
  },
}

export default function CalculatorsPage() {
  return (
    <>
      {/* Structured Data - ItemList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "6Pack NZ Fitness Calculators",
            "description": "Free fitness calculators for health and wellness goals",
            "numberOfItems": 6,
            "itemListElement": calculators.map((calc, index) => ({
              "@type": "SoftwareApplication",
              "position": index + 1,
              "name": calc.title,
              "description": calc.detail,
              "url": `https://www.6pack.co.nz/calculators/${calc.id}`,
              "applicationCategory": "HealthApplication",
              "operatingSystem": "Web Browser",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "NZD"
              }
            }))
          })
        }}
      />

      <PageHeader
        title="Calculators"
        intro="Six calculators, no sign-up. They all give estimates, so use the same one each time and watch the trend."
      />
      <div className="wrap pb-20">
        <ul className="border-t-2 border-ink">
          {calculators.map((calc) => (
            <li key={calc.id} className="border-b border-gray-200">
              <Link href={`/calculators/${calc.id}/`} className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[1fr_1.4fr] md:items-baseline">
                <h2 className="display text-4xl group-hover:text-primary-700 sm:text-5xl">{calc.short}</h2>
                <p className="text-lg leading-relaxed text-gray-700">
                  <strong className="text-ink">{calc.question}</strong> {calc.detail}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-lg text-gray-700">
          Trying to see your abs? The <Link href="/how-to-get-a-six-pack/" className="link">six pack guide</Link> shows
          which numbers matter and what to do with them.
        </p>
      </div>
    </>
  );
}
