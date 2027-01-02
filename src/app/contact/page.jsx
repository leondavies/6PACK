import PageHeader from '../../components/PageHeader';

export const metadata = {
  title: 'Contact Us',
  description: 'Email 6Pack NZ about a mistake, a broken calculator, an article idea, a gym listing or a privacy request.',
  alternates: {
    canonical: 'https://www.6pack.co.nz/contact/',
  },
};

const topics = [
  ['A mistake in an article', 'Tell us which article and what is wrong. A link to a better source helps.'],
  ['A calculator problem', 'Send the numbers you entered, the result you got and the browser you use.'],
  ['An article or calculator idea', 'Tell us the question you could not find a good answer to.'],
  ['Gyms and partnerships', 'Include your gym or business name, location and website.'],
  ['Privacy', 'Ask what we hold about you, or ask us to correct or delete it.'],
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" intro="There is one inbox for everything, and we usually reply within two working days." />
      <div className="wrap pb-20">
        <a href="mailto:info@6pack.co.nz" className="display inline-block text-4xl underline decoration-primary-600 decoration-4 underline-offset-8 hover:text-primary-700 sm:text-6xl">
          info@6pack.co.nz
        </a>
        <h2 className="section-title mt-14">What to include</h2>
        <dl className="mt-5 border-t-2 border-ink">
          {topics.map(([topic, text]) => (
            <div key={topic} className="grid gap-1 border-b border-gray-200 py-4 md:grid-cols-[1fr_2fr] md:gap-8">
              <dt className="text-lg font-bold">{topic}</dt>
              <dd className="text-gray-700">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
