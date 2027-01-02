import PageHeader from '../PageHeader';

// Heading for the calculator pages and the six pack guide. Server-compatible.
export default function CalculatorHero({
  title,
  subtitle,
  backHref = '/calculators/',
  backLabel = 'All calculators',
}) {
  return (
    <div className="border-b-2 border-ink">
      <PageHeader title={title} intro={subtitle} back={{ href: backHref, label: backLabel }} />
    </div>
  );
}
