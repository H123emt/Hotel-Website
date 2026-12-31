import { useState } from 'react';

export function SkeletonImage({ src, alt, className = '', loading = 'lazy' }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-cream-100">
      {!loaded && <div aria-hidden="true" className="animate-shimmer absolute inset-0" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </div>
  );
}
