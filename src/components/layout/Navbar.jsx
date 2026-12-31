import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { toggleMobileMenu } from '../../redux/ui/uiSlice';
import { HOTEL_INFO } from '../../utils/constants';
import { Button } from '../common/Button';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Book Now' },
  { to: '/dining', label: 'Dining' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contactus', label: 'Contact Us' },
];

export function Navbar() {
  const dispatch = useDispatch();
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen);

  const closeMenu = () => dispatch(toggleMobileMenu(false));

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex flex-col focus-visible:outline-forest-700"
        >
          <span className="font-serif text-2xl font-bold tracking-tight text-forest-800">
            {HOTEL_INFO.name}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-widest text-charcoal-500">
            Hotel &amp; Kitchen · {HOTEL_INFO.city}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive
                  ? 'text-forest-800 underline decoration-terracotta-600 decoration-2 underline-offset-8'
                  : 'text-charcoal-700 hover:text-forest-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={HOTEL_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-700 hover:text-forest-800"
          >
            <Phone className="h-4 w-4 text-forest-700" />
            <span>{HOTEL_INFO.phone}</span>
          </a>
          <Button to="/rooms" variant="primary" size="sm">
            Book a Room
          </Button>
        </div>

        <button
          type="button"
          onClick={() => dispatch(toggleMobileMenu())}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          className="rounded-lg p-2 text-charcoal-800 hover:bg-cream-100 lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="animate-drawer-down border-t border-cream-200 bg-white px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium ${isActive ? 'bg-forest-50 text-forest-800' : 'text-charcoal-800 hover:bg-cream-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/blog"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2.5 text-base font-medium text-charcoal-800 hover:bg-cream-100"
            >
              Local Guide &amp; Blog
            </NavLink>
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-cream-200 pt-4">
            <Button to="/rooms" variant="primary" onClick={closeMenu} className="w-full">
              Book a Room
            </Button>
            <Button to="/dining#reserve" variant="outline" onClick={closeMenu} className="w-full">
              Reserve a Table
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
