export function Input({
  label,
  id,
  error,
  as = 'input',
  className = '',
  required = false,
  children,
  ...props
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  const baseFieldClasses =
    'w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-charcoal-900 placeholder:text-charcoal-400 transition-colors focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20';
  const borderClass = error ? 'border-terracotta-600' : 'border-cream-300';

  const FieldTag = as;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-charcoal-800">
          {label}
          {required && <span className="ml-1 text-terracotta-600" aria-hidden="true">*</span>}
        </label>
      )}
      <FieldTag
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`${baseFieldClasses} ${borderClass}`}
        {...props}
      >
        {children}
      </FieldTag>
      {error && (
        <p id={`${inputId}-error`} role="alert" className="text-xs font-medium text-terracotta-700">
          {error}
        </p>
      )}
    </div>
  );
}
