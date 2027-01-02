'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import PageHeader from '../../components/PageHeader';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-NZ', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const field = 'border border-gray-400 bg-white px-3 py-3';

// `articles` is passed in without `content` so the full article text stays out
// of the client bundle.
export default function ArticlesClient({ articles, categories }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Preselect the category from ?category=<slug> (homepage category links).
  // Read after mount rather than with useSearchParams, which would drop the
  // article list from the prerendered HTML.
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('category');
    const category = categories.find(c => c.slug === slug);
    if (category) setSelectedCategory(category.name);
  }, [categories]);

  const filteredArticles = useMemo(() => {
    const term = searchTerm.toLowerCase();
    const dateOf = (article) => article.updatedDate || article.publishDate;
    return articles
      .filter((article) =>
        (selectedCategory === 'all' || article.category === selectedCategory) &&
        [article.title, article.excerpt, ...article.tags].some((text) => text.toLowerCase().includes(term)))
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        const order = dateOf(b).localeCompare(dateOf(a)) || b.publishDate.localeCompare(a.publishDate);
        return sortBy === 'oldest' ? -order : order;
      });
  }, [articles, searchTerm, selectedCategory, sortBy]);

  return (
    <>
      <PageHeader
        title="Articles"
        intro="Food, fat loss, lifting and recovery, including the bits the supplement aisle would rather you skipped."
      />

      <div className="wrap pb-20">
        <div className="grid gap-3 border-y-2 border-ink py-4 sm:grid-cols-[1fr_auto_auto]">
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`${field} placeholder:text-gray-500`}
          />
          <select aria-label="Topic" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className={field}>
            <option value="all">All topics</option>
            {categories.map(category => (
              <option key={category.id} value={category.name}>{category.name}</option>
            ))}
          </select>
          <select aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={field}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">A to Z</option>
          </select>
        </div>

        <ul className="divide-y divide-gray-200">
          {filteredArticles.map(article => (
            <li key={article.id}>
              <Link href={`/articles/${article.slug}/`} className="group grid grid-cols-[6.5rem_1fr] gap-4 py-6 sm:grid-cols-[15rem_1fr] sm:gap-8">
                <img src={article.image.replace(/w=\d+&h=\d+/, 'w=480&h=320')} alt="" loading="lazy" className="aspect-square w-full object-cover sm:aspect-[3/2]" />
                <div>
                  <h2 className="text-xl font-extrabold leading-tight group-hover:text-primary-700 sm:text-3xl">{article.title}</h2>
                  <p className="mt-2 hidden max-w-2xl leading-relaxed text-gray-700 sm:block">{article.excerpt}</p>
                  <p className="mt-2 text-sm text-gray-600 sm:mt-3">
                    {article.category}, {article.readTime}. {article.updatedDate ? 'Updated' : 'Published'} {formatDate(article.updatedDate || article.publishDate)}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {filteredArticles.length === 0 && (
          <p className="py-12 text-lg text-gray-700">
            Nothing matches that.{' '}
            <button type="button" className="link" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}>
              Show all articles
            </button>
          </p>
        )}
      </div>
    </>
  );
}
