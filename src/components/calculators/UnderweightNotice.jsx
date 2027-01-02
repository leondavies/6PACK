import Link from 'next/link';

export default function UnderweightNotice() {
  return (
    <div role="alert" className="border-y-2 border-ink py-5">
      <h3 className="text-2xl font-bold">We can’t give you a weight-loss target</h3>
      <p className="mt-2 leading-relaxed text-gray-700">
        Your weight is already below the healthy range for your height. Losing more could harm your health. Choose
        maintain or gain instead, or talk to your GP.
      </p>
      <p className="mt-3 leading-relaxed text-gray-700">
        If food or your weight is taking over your thoughts, the{' '}
        <Link href="https://www.ed.org.nz" className="link">Eating Disorders Association of New Zealand</Link> can help.
      </p>
    </div>
  );
}
