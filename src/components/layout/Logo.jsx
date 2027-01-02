// The mark is a six pack: two columns, three rows. The homepage repeats the
// same shape with the six calculators.
export function Mark({ className = '' }) {
  return (
    <svg viewBox="0 0 20 26" width="20" height="26" className={className} aria-hidden="true" fill="currentColor">
      {[0, 9, 18].map((y) => (
        <g key={y}>
          <rect x="0" y={y} width="9" height="8" rx="2" />
          <rect x="11" y={y} width="9" height="8" rx="2" />
        </g>
      ))}
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="h-7 w-auto text-primary-600" />
      <span className="display text-3xl">6Pack</span>
    </span>
  );
}
