import { articles } from '../data/products';
import { lastChecked } from '../data/supplementPrices';
import { getAllLandingPageParams } from '../data/calculatorLandingPages';

export default function sitemap() {
  const baseUrl = 'https://www.6pack.co.nz';

  // Static pages - all URLs have trailing slashes to match trailingSlash: true config
  // lastModified is only set where we know the real date: a date that changes on
  // every build teaches search engines to ignore it.
  const staticPages = [
    {
      url: `${baseUrl}/`,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/how-to-get-a-six-pack/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles/`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculators/`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/calculators/bmi/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculators/bmr/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculators/body-fat/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculators/macro/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculators/one-rep-max/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/calculators/ideal-weight/`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/workout-planner/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/six-pack-program/`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/supplement-prices/tested-protein/`,
      lastModified: new Date(lastChecked),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/supplement-prices/whey-protein/`,
      lastModified: new Date(lastChecked),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/supplement-prices/creatine/`,
      lastModified: new Date(lastChecked),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/supplement-prices/`,
      lastModified: new Date(lastChecked),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/workouts/`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/workouts/chest/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/workouts/legs/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/workouts/core/`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/gym-finder/`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about/`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact/`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];

  // Dynamic article pages - add trailing slashes
  const articlePages = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}/`,
    lastModified: new Date(article.updatedDate || article.publishDate),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Programmatic calculator landing pages (high-intent money pages)
  const calculatorLandingPagesUrls = getAllLandingPageParams().map(({ calculator, slug }) => ({
    url: `${baseUrl}/calculators/${calculator}/${slug}/`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticPages, ...articlePages, ...calculatorLandingPagesUrls];
}