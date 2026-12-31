import { Expand } from 'lucide-react';
import { SkeletonImage } from '../common/SkeletonImage';

export function GalleryGrid({ items, onSelectItem }) {
  if (!items.length) {
    return (
      <p className="py-12 text-center text-sm text-charcoal-600">
        No photos found in this category.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelectItem(item)}
          className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-cream-200 bg-cream-100 text-left focus-visible:outline-forest-700"
        >
          <SkeletonImage
            src={item.image}
            alt={`${item.title} — ${item.caption}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal-900/75 via-charcoal-900/15 to-transparent p-4 opacity-90 transition-opacity">
            <div className="flex items-end justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-cream-200">
                  {item.category}
                </span>
                <h3 className="font-serif text-base font-semibold text-white">{item.title}</h3>
              </div>
              <span className="rounded-lg bg-white/20 p-1.5 text-white backdrop-blur-sm">
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
