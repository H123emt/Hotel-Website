import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-forest-700 text-white hover:bg-forest-800 focus-visible:outline-forest-700 shadow-sm',
  secondary:
    'bg-terracotta-600 text-white hover:bg-terracotta-700 focus-visible:outline-terracotta-600 shadow-sm',
  outline:
    'border border-forest-700 text-forest-800 bg-transparent hover:bg-forest-50 focus-visible:outline-forest-700',
  ghost:
    'text-charcoal-800 hover:bg-cream-100 focus-visible:outline-forest-700',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  className = '',
  disabled = false,
  loading = false,
  loadingText = 'Submitting...',
  magnetic = false,
  ...props
}) {
  const elRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (!magnetic || disabled || loading) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = elRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setOffset({ x, y });
  };

  const handlePointerLeave = () => {
    if (magnetic) setOffset({ x: 0, y: 0 });
  };

  const baseClasses =
    'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg font-medium transition-all duration-200 active:scale-[0.96] disabled:opacity-50 disabled:cursor-not-allowed';
  const classes = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${
    SIZES[size] || SIZES.md
  } ${className}`;

  const magneticStyle = magnetic
    ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
    : undefined;

  if (to) {
    return (
      <Link
        ref={elRef}
        to={to}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={magneticStyle}
        className={classes}
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={elRef}
        href={href}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={magneticStyle}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      disabled={disabled || loading}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={magneticStyle}
      className={classes}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
