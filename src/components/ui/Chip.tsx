export function Chip({
  label, active, onClick,
}: { label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        'rounded-pill border px-4 py-1.5 text-sm transition ' +
        (active
          ? 'border-tn-cyan text-tn-cyan'
          : 'border-tn-line text-tn-muted hover:text-tn-text')
      }
    >
      {label}
    </button>
  );
}
