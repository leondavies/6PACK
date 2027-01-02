import Link from 'next/link';

const AuthorBio = () => (
  <div className="my-10 border-l-4 border-ink pl-5">
    <h2 className="text-xl font-bold">About this article</h2>
    <p className="mt-2 leading-relaxed text-gray-700">
      Published by 6Pack NZ, a New Zealand fitness site. This is general information, not personal medical advice, so
      talk to your GP or another qualified professional about your own situation. Spotted a mistake?{' '}
      <Link href="/contact/" className="link">Tell us</Link> and we will look into it.
    </p>
  </div>
);

export default AuthorBio;
