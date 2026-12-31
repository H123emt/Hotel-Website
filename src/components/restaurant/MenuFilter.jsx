import { useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { setCategory, setDietary, setSearchQuery } from '../../redux/restaurant/restaurantSlice';
import { DIETARY_FILTERS, MENU_CATEGORIES } from '../../utils/constants';
import { GlideTabs } from '../common/GlideTabs';

export function MenuFilter() {
  const dispatch = useDispatch();
  const { category, dietary, searchQuery } = useSelector((state) => state.restaurant);
  const [searchOpen, setSearchOpen] = useState(Boolean(searchQuery));
  const inputRef = useRef(null);

  const openSearch = () => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  const clearOrCloseSearch = () => {
    dispatch(setSearchQuery(''));
    setSearchOpen(false);
  };

  return (
    <div className="space-y-4">
      <GlideTabs
        tabs={MENU_CATEGORIES}
        activeTab={category}
        onChange={(cat) => dispatch(setCategory(cat))}
        ariaLabel="Menu categories"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
            Dietary:
          </span>
          <GlideTabs
            tabs={DIETARY_FILTERS}
            activeTab={dietary}
            onChange={(diet) => dispatch(setDietary(diet))}
            ariaLabel="Dietary filters"
            variant="terracotta"
            size="sm"
          />
        </div>

        {/* Search Expand */}
        <div
          className={`relative flex items-center overflow-hidden rounded-full border border-cream-200 bg-white shadow-soft transition-all duration-300 ease-out ${
            searchOpen ? 'w-full sm:w-72' : 'w-10'
          }`}
        >
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search menu dishes"
            className="flex h-10 w-10 shrink-0 items-center justify-center text-charcoal-700 transition-transform active:scale-90 hover:text-forest-800"
          >
            <Search className="h-4 w-4" />
          </button>
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            onBlur={() => {
              if (!searchQuery) setSearchOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') clearOrCloseSearch();
            }}
            placeholder="Search Dalma, Paneer, Chai..."
            aria-label="Search dishes by name or ingredient"
            className={`w-full bg-transparent pr-9 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none ${
              searchOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          />
          {searchOpen && (
            <button
              type="button"
              onClick={clearOrCloseSearch}
              aria-label="Clear dish search"
              className="absolute right-2 rounded-full p-1 text-charcoal-500 hover:bg-cream-100 hover:text-charcoal-900"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
