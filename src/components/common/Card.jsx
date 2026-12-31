export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`rounded-2xl border border-cream-200 bg-white shadow-soft ${
        hover ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
