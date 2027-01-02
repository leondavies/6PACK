import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { articles } from '../../../data/products';
import ArticleShare from '../../../components/ui/ArticleShare';
import TableOfContents from '../../../components/ui/TableOfContents';
import ClientArticle from '../../../components/ClientArticle';
import AuthorBio from '../../../components/AuthorBio';
import RelatedTools from '../../../components/RelatedTools';

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata(props) {
  const params = await props.params;
  const article = articles.find(a => a.slug === params.slug);
  
  if (!article) {
    return {
      title: 'Article Not Found | 6Pack NZ',
    };
  }

  return {
    title: `${article.metaTitle || article.title} | 6Pack NZ`,
    description: article.metaDescription || article.excerpt,
    keywords: article.tags.join(', '),
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [
        {
          url: article.image.replace(/w=\d+&h=\d+/, 'w=1200&h=630'),
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      url: `https://www.6pack.co.nz/articles/${article.slug}/`,
      type: 'article',
      authors: [article.author],
      publishedTime: article.publishDate,
      modifiedTime: article.updatedDate || article.publishDate,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [article.image.replace(/w=\d+&h=\d+/, 'w=1200&h=630')],
    },
    alternates: {
      canonical: `https://www.6pack.co.nz/articles/${article.slug}/`,
    },
  };
}

export default async function ArticlePage(props) {
  const params = await props.params;
  const { slug } = params;
  const article = articles.find(a => a.slug === slug);
  
  // Process content to add IDs to headings and format TLDR
  const processedContent = article ? (() => {
    // The page renders its own <h1>, so drop the title heading from the content
    let html = marked(article.content.replace(/^\s*# .+\n/, ''));
    
    // Add IDs to h2 and h3 tags
    html = html.replace(/<h([23])>([^<]+)<\/h[23]>/g, (match, level, text) => {
      const id = text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/^-+|-+$/g, '');
      return `<h${level} id="${id}">${text}</h${level}>`;
    });
    
    // Let wide tables scroll sideways on phones
    html = html.replace(/<table>/g, '<div class="overflow-x-auto" tabindex="0" role="region" aria-label="Comparison table"><table>').replace(/<\/table>/g, '</table></div>');

    // Fix TLDR formatting - convert bullet points to proper list items
    html = html.replace(
      /<h2 id="tldr">TLDR<\/h2>\s*<p>(.*?)<\/p>/s,
      (match, content) => {
        // Split by bullet points and create proper list items
        const items = content
          .split('•')
          .filter(item => item.trim())
          .map(item => {
            const trimmed = item.trim();
            // Extract bold text and description
            const boldMatch = trimmed.match(/^<strong>(.*?)<\/strong>:\s*(.*)/);
            if (boldMatch) {
              return `<li><strong>${boldMatch[1]}</strong>: ${boldMatch[2]}</li>`;
            }
            return `<li>${trimmed}</li>`;
          });
        
        return `<h2 id="tldr">TLDR</h2>\n<ul class="tldr">\n${items.join('\n')}\n</ul>`;
      }
    );
    
    return html;
  })() : '';

  if (!article) {
    return notFound();
  }

  // Start from the next article and wrap around, so every article gets linked to
  const position = articles.indexOf(article);
  const relatedArticles = [...articles.slice(position + 1), ...articles.slice(0, position)]
    .sort((a, b) => (b.category === article.category) - (a.category === article.category))
    .slice(0, 3);

  return (
    <ClientArticle>
      {/* Structured Data - Article */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            image: {
              "@type": "ImageObject",
              url: article.image.replace(/w=\d+&h=\d+/, 'w=1200&h=630'),
              width: 1200,
              height: 630,
            },
            author: {
              "@type": "Organization",
              name: article.author,
              url: "https://www.6pack.co.nz/about/",
            },
            publisher: {
              "@type": "Organization",
              name: "6Pack NZ",
              logo: {
                "@type": "ImageObject",
                url: "https://www.6pack.co.nz/og-image.jpg",
              },
            },
            datePublished: article.publishDate,
            dateModified: article.updatedDate || article.publishDate,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `https://www.6pack.co.nz/articles/${article.slug}/`,
            },
          }),
        }}
      />

      {/* Structured Data - Breadcrumbs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.6pack.co.nz"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Articles",
                "item": "https://www.6pack.co.nz/articles/"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": article.title,
                "item": `https://www.6pack.co.nz/articles/${article.slug}`
              }
            ]
          }),
        }}
      />

      <div className="wrap pb-20 pt-8 sm:pt-12">
        <Link href="/articles/" className="inline-block py-1 font-medium text-gray-600 hover:text-primary-700">
          ← All articles
        </Link>
        <h1 className="display mt-4 max-w-5xl text-4xl sm:text-6xl lg:text-7xl">{article.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-700 sm:text-xl">{article.excerpt}</p>
        <p className="mt-5 text-gray-600">
          {article.author}. {article.updatedDate ? 'Updated' : 'Published'}{' '}
          {new Date(article.updatedDate || article.publishDate).toLocaleDateString('en-NZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}. {article.readTime}.
        </p>
        <img
          src={article.image.replace(/w=\d+&h=\d+/, 'w=1400&h=700')}
          alt={article.title}
          className="mt-8 aspect-[3/2] w-full object-cover sm:aspect-[21/9]"
          fetchPriority="high"
        />

        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-16">
          <div className="min-w-0">
            <article className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: processedContent }} />
            </article>

            <RelatedTools category={article.category} />
            <AuthorBio />

            {relatedArticles.length > 0 && (
              <div className="mt-12 border-t-2 border-ink pt-5">
                <h2 className="text-2xl font-extrabold">Read next</h2>
                <ul>
                  {relatedArticles.map(relatedArticle => (
                    <li key={relatedArticle.id} className="border-b border-gray-200">
                      <Link href={`/articles/${relatedArticle.slug}/`} className="group flex items-center gap-5 py-4">
                        <img src={relatedArticle.image.replace(/w=\d+&h=\d+/, 'w=224&h=160')} alt="" loading="lazy" className="h-20 w-28 flex-shrink-0 object-cover" />
                        <span className="text-lg font-bold leading-snug group-hover:text-primary-700">{relatedArticle.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div>
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-6 overflow-y-auto">
              <ArticleShare url={`https://www.6pack.co.nz/articles/${article.slug}/`} title={article.title} excerpt={article.excerpt} />
              <TableOfContents content={processedContent} />
            </div>
          </div>
        </div>
      </div>
    </ClientArticle>
  );
}
