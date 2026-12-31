import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ item, items, onClose, onNavigate }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-charcoal-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute right-3 top-3 z-10 rounded-full bg-charcoal-900/70 p-2 text-white hover:bg-charcoal-800"
        >
          <X className="h-5 w-5" />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-charcoal-900/70 p-2 text-white hover:bg-charcoal-800"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-charcoal-900/70 p-2 text-white hover:bg-charcoal-800"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        <div className="aspect-[16/10] w-full bg-black">
          <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
        </div>

        <div className="flex items-center justify-between gap-4 bg-charcoal-900 px-5 py-4 text-white">
          <div>
            <p className="text-xs uppercase tracking-wider text-cream-300">{item.category}</p>
            <h3 className="font-serif text-lg font-semibold text-white">{item.title}</h3>
            <p className="text-sm text-cream-200">{item.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
