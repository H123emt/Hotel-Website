export function ReviewScoreBar({ label, score, outOf = 5 }) {
  const percentage = Math.min(100, Math.round((score / outOf) * 100));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-charcoal-800">{label}</span>
        <span className="font-semibold text-forest-800">
          {score.toFixed(1)} / {outOf}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-cream-200"
        role="progressbar"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={outOf}
        aria-label={`${label} score`}
      >
        <div
          className="h-full rounded-full bg-forest-700 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
