import Link from 'next/link';
import { Info } from 'lucide-react';

const AuthorBio = () => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 my-8">
    <div className="flex items-center mb-2">
      <Info className="text-primary-600 mr-2" size={20} aria-hidden="true" />
      <h2 className="text-xl font-bold text-gray-900">About this article</h2>
    </div>
    <p className="text-gray-700 leading-relaxed">
      Published by 6Pack NZ, a New Zealand fitness site. This is general information, not personal medical advice, so
      talk to your GP or another qualified professional about your own situation. Spotted a mistake?{' '}
      <Link href="/contact/" className="text-primary-700 underline">Tell us</Link> and we will look into it.
    </p>
  </div>
);

export default AuthorBio;
