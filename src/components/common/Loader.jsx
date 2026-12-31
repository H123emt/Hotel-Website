export function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-3 border-cream-300 border-t-forest-700" />
      <span className="text-sm text-charcoal-600">{label}</span>
    </div>
  );
}
