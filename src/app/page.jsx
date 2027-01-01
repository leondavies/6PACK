import Link from "next/link";
import { ArrowRight, BookOpen, Target, TrendingUp, Users, Scale, MapPin } from "lucide-react";
import BlurIn from "../components/blurText";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import { articles, fitnessCategories } from "../data/products";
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
    answer: "No. Our chest, leg and core guides all include home workouts. If you want a gym, the gym finder can show you what is nearby."
  }
];

function HomePage() {
  const categoryCounts = Object.fromEntries(
    fitnessCategories.map(({ name }) => [name, articles.filter(article => article.category === name).length])
  );
  const featuredArticles = articles.filter(article => article.featured).slice(0, 3);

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
              "description": "Comprehensive fitness platform with free calculators, workout plans, and nutrition guides",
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white overflow-hidden">
        {/* Hero Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=600&fit=crop&fm=webp&q=85"
            alt=""
            className="w-full h-full object-cover opacity-30"
            fetchPriority="high"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <BlurIn
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
              word="Get Your Six Pack"
            />
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Free calculators, ab workouts and practical nutrition guides for New Zealanders.
              Find your body fat, set your calories and follow a plan that works.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <BookOpen className="mr-2" size={16} />
                Free, no sign-up
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Target className="mr-2" size={16} />
                Established formulas
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <TrendingUp className="mr-2" size={16} />
                Made for New Zealand
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/how-to-get-a-six-pack/"
                className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Read the Six Pack Guide
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/calculators/body-fat/"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors inline-flex items-center justify-center"
              >
                Check Your Body Fat
                <Target className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Fitness Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guides to losing fat, building muscle and eating well
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredArticles.map(article => (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="h-48 overflow-hidden">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <span className="text-gray-500 text-sm ml-2">{article.readTime}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    <span>{article.author}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/articles"
              className="bg-gray-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-colors inline-flex items-center"
            >
              View All Articles
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Your plan for visible abs, in three steps
            </h2>
            <ol className="text-lg text-gray-700 leading-relaxed space-y-6 text-left">
              <li>
                <strong>1. Find your starting point.</strong> Use a tape measure and the{" "}
                <Link href="/calculators/body-fat/" className="text-primary-700 underline">body fat calculator</Link>.
                Abs usually show at around 10–12% body fat for men and 16–19% for women.
              </li>
              <li>
                <strong>2. Set your food.</strong> The{" "}
                <Link href="/calculators/macro/weight-loss/" className="text-primary-700 underline">fat-loss macro calculator</Link>{" "}
                gives you daily calories and protein. You can hit both with food from any Kiwi supermarket.
              </li>
              <li>
                <strong>3. Train your whole body, and your abs.</strong> Lift two to four times a week and add a routine from the{" "}
                <Link href="/workouts/core/" className="text-primary-700 underline">core and abs workout guide</Link>.
              </li>
            </ol>
            <p className="mt-8 text-lg text-gray-700">
              Want the detail? Read <Link href="/how-to-get-a-six-pack/" className="text-primary-700 underline">how to get a six pack</Link>,
              including how long it takes from where you are now.
            </p>
          </div>
        </div>
      </section>

      {/* Fitness Calculators Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white overflow-hidden py-20">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop&fm=webp&q=85"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Fitness Calculators
            </h2>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
              Take the guesswork out of your fitness journey with our science-based calculators
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm mt-8">
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <Target className="mr-2" size={16} />
                Personalised results
              </div>
              <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
                <TrendingUp className="mr-2" size={16} />
                Science-backed formulas
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* BMI Calculator */}
            <Link
              href="/calculators/bmi"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Scale className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                BMI Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Calculate your Body Mass Index and understand your weight status
              </p>
            </Link>

            {/* BMR Calculator */}
            <Link
              href="/calculators/bmr"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-red-600 font-bold text-lg">🔥</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                BMR Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Determine your daily calorie needs and metabolic rate
              </p>
            </Link>

            {/* Body Fat Calculator */}
            <Link
              href="/calculators/body-fat"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Target className="text-purple-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                Body Fat Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Estimate your body fat percentage using proven methods
              </p>
            </Link>

            {/* 1RM Calculator */}
            <Link
              href="/calculators/one-rep-max"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-orange-600 font-bold text-lg">💪</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                1RM Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Calculate your one-rep max for strength training
              </p>
            </Link>

            {/* Macro Calculator */}
            <Link
              href="/calculators/macro"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-green-600 font-bold text-lg">🍎</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                Macro Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Plan your daily macronutrient needs for optimal results
              </p>
            </Link>

            {/* Ideal Weight Calculator */}
            <Link
              href="/calculators/ideal-weight"
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                Ideal Weight Calculator
              </h3>
              <p className="text-gray-600 text-sm">
                Find your ideal weight range based on scientific formulas
              </p>
            </Link>
          </div>
          
          <div className="text-center">
            <Link
              href="/calculators"
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
            >
              View All Calculators
              <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gym Finder Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Find Gyms Near You
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Discover the best fitness centers across New Zealand. Search by location, filter by amenities, and find the perfect gym that matches your fitness goals.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                    <MapPin className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Use your location or search by address</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                    <Target className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Filter by distance, amenities, and gym type</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                    <Users className="w-4 h-4 text-primary-600" />
                  </div>
                  <span className="text-gray-700">Find gyms from major NZ chains and local centers</span>
                </div>
              </div>

              <Link
                href="/gym-finder"
                className="bg-primary-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-700 transition-colors inline-flex items-center"
              >
                Find Gyms Near Me
                <MapPin className="ml-2" size={20} />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
                <img
                  src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=400&fit=crop&fm=webp&q=85"
                  alt="Modern gym interior with equipment"
                  loading="lazy"
                  className="w-full h-64 object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitness Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Explore Fitness Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive guides covering every aspect of fitness and training
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fitnessCategories.map(category => (
              <div key={category.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-32 overflow-hidden">
                  <ImageWithFallback
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {categoryCounts[category.name]} {categoryCounts[category.name] === 1 ? "article" : "articles"}
                    </span>
                    <Link
                      href={`/articles/?category=${category.slug}`}
                      className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
                    >
                      Explore
                      <ArrowRight className="ml-1" size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-10 text-center">Common Questions</h2>
          <div className="space-y-6">
            {homeFaqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-4">
            Ready to start?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Pick a guide or a workout and do the first session this week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/articles"
              className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
            >
              Start Reading Articles
              <BookOpen className="ml-2" size={20} />
            </Link>
            <Link
              href="/workouts"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-colors inline-flex items-center justify-center"
            >
              Browse Workouts
              <Users className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;