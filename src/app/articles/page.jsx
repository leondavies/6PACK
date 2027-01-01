import { articles, fitnessCategories } from '../../data/products';
import SEO from '../../components/SEO';
import ArticlesClient from './ArticlesClient';

export default function ArticlesPage() {
  return (
    <>
      <SEO
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Articles', url: '/articles/' },
        ]}
        structuredData={{
          type: 'CollectionPage',
          data: {
            name: '6Pack NZ Fitness Articles',
            description: 'Guides to building muscle, losing fat, nutrition and recovery for New Zealanders.',
            url: 'https://www.6pack.co.nz/articles/',
          },
        }}
      />
      <ArticlesClient
        articles={articles.map(({ content, ...listing }) => listing)}
        categories={fitnessCategories}
      />
    </>
  );
}
