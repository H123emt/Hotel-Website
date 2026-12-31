import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

export function HoldToConfirmButton({
  onConfirm,
  durationMs = 850,
  label = 'Hold to Confirm Booking',
  holdingLabel = 'Keep holding...',
  disabled = false,
  className = '',
}) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);
  const confirmedRef = useRef(false);

  const cancelHold = () => {
    setIsHolding(false);
    setProgress(0);
    confirmedRef.current = false;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startHold = () => {
    if (disabled || isHolding) return;
    setIsHolding(true);
    confirmedRef.current = false;
    startRef.current = performance.now();

    const step = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      setProgress(pct);

      if (pct >= 100) {
        if (!confirmedRef.current) {
          confirmedRef.current = true;
          setIsHolding(false);
          setProgress(0);
          onConfirm();
        }
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleKeyDown = (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      cancelHold();
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      aria-label={`${label}. Press and hold to confirm.`}
      className={`relative select-none overflow-hidden rounded-lg bg-forest-700 px-6 py-3 text-base font-medium text-white shadow-sm transition-transform duration-150 hover:bg-forest-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-terracotta-600/90 transition-none"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {progress > 0 ? (
          <>
            <Check className="h-4 w-4" />
            <span>{holdingLabel}</span>
          </>
        ) : (
          <span>{label}</span>
        )}
      </span>
    </button>
  );
}
