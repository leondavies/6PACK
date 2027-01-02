import Link from 'next/link';

const MedicalDisclaimer = ({ calculatorType = 'calculator' }) => (
  <aside className="border-t border-gray-300 pt-4 text-sm leading-relaxed text-gray-700">
    <p>
      <strong className="text-ink">This {calculatorType} gives estimates, not medical advice.</strong> The formulas do
      not suit everyone, and age, body composition, medication and health conditions all change the real number. Talk
      to your GP or a registered dietitian before you make big changes to your diet or training, especially if you
      have a health condition. See our full{' '}
      <Link href="/disclaimer/" className="link">disclaimer</Link> and{' '}
      <Link href="/privacy/" className="link">privacy policy</Link>.
    </p>
  </aside>
);

export default MedicalDisclaimer;
