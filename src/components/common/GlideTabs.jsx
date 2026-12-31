import { useEffect, useRef, useState } from 'react';

export function GlideTabs({
  tabs,
  activeTab,
  onChange,
  ariaLabel = 'Tabs',
  variant = 'forest',
  size = 'md',
}) {
  const containerRef = useRef(null);
  const tabRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, opacity: 0 });

  useEffect(() => {
    const updatePill = () => {
      const activeEl = tabRefs.current[activeTab];
      const containerEl = containerRef.current;
      if (!activeEl || !containerEl) return;

      setPillStyle({
        left: activeEl.offsetLeft,
        top: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        opacity: 1,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeTab, tabs]);

  const pillBg = variant === 'terracotta' ? 'bg-terracotta-600' : 'bg-forest-700';
  const paddingClass = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className="relative flex flex-wrap gap-1.5 rounded-2xl border border-cream-200 bg-white p-1.5 shadow-soft"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-xl ${pillBg} shadow-sm transition-all duration-300 ease-out`}
        style={{
          transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
          width: `${pillStyle.width}px`,
          height: `${pillStyle.height}px`,
          opacity: pillStyle.opacity,
          left: 0,
          top: 0,
        }}
      />

      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            ref={(el) => {
              tabRefs.current[tab] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className={`relative z-10 rounded-xl font-medium transition-colors duration-200 active:scale-95 ${paddingClass} ${
              isActive ? 'text-white' : 'text-charcoal-700 hover:text-charcoal-900'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
