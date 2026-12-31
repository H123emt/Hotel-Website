const BADGE_VARIANTS = {
  neutral: 'bg-cream-100 text-charcoal-800 border-cream-200',
  green: 'bg-forest-50 text-forest-800 border-forest-200',
  terracotta: 'bg-terracotta-50 text-terracotta-700 border-terracotta-100',
  veg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  nonveg: 'bg-rose-50 text-rose-800 border-rose-200',
  jain: 'bg-amber-50 text-amber-800 border-amber-200',
  spicy: 'bg-orange-50 text-orange-800 border-orange-200',
};

export function Badge({ children, variant = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}
