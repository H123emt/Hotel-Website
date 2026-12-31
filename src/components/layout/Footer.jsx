import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../../utils/constants';

const FOOTER_LINK_CLASS =
  'inline-block transition-all duration-200 hover:translate-x-1 hover:text-white active:scale-95 active:text-terracotta-100';

export function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-forest-900 pb-24 text-cream-100 md:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 text-center sm:px-6 md:grid-cols-2 md:text-left lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="font-serif text-xl font-bold text-white">{HOTEL_INFO.fullName}</h3>
          <p className="mt-2 text-sm leading-relaxed text-cream-200">{HOTEL_INFO.tagline}</p>
        </div>

        <div>
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-cream-300">
            Explore
          </h4>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link to="/rooms" className={FOOTER_LINK_CLASS}>
                Rooms &amp; Rates
              </Link>
            </li>
            <li>
              <Link to="/dining" className={FOOTER_LINK_CLASS}>
                Stay Now Kitchen &amp; Menu
              </Link>
            </li>
            <li>
              <Link to="/facilities" className={FOOTER_LINK_CLASS}>
                Facilities &amp; Banquets
              </Link>
            </li>
            <li>
              <Link to="/gallery" className={FOOTER_LINK_CLASS}>
                Photo Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-cream-300">
            Guest Info
          </h4>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link to="/about" className={FOOTER_LINK_CLASS}>
                Our Story &amp; Team
              </Link>
            </li>
            <li>
              <Link to="/reviews" className={FOOTER_LINK_CLASS}>
                Guest Reviews
              </Link>
            </li>
            <li>
              <Link to="/blog" className={FOOTER_LINK_CLASS}>
                Bhubaneswar Local Guide
              </Link>
            </li>
            <li>
              <Link to="/policies" className={FOOTER_LINK_CLASS}>
                Hotel Policies &amp; Cancellation
              </Link>
            </li>
            <li>
              <Link to="/contactus" className={FOOTER_LINK_CLASS}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-semibold uppercase tracking-wider text-cream-300">
            Reach Us
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm text-cream-200">
            <li className="text-center md:flex md:items-start md:justify-start md:gap-2.5 md:text-left">
              <MapPin className="mr-1.5 -mt-0.5 inline-block h-4 w-4 shrink-0 text-terracotta-500 md:mr-0 md:mt-0.5" />
              <span>{HOTEL_INFO.address}</span>
            </li>
            <li className="flex items-center justify-center gap-2.5 md:justify-start">
              <Phone className="h-4 w-4 shrink-0 text-terracotta-500" />
              <a href={HOTEL_INFO.phoneHref} className={FOOTER_LINK_CLASS}>
                {HOTEL_INFO.phone}
              </a>
            </li>
            <li className="flex items-center justify-center gap-2.5 md:justify-start">
              <Mail className="h-4 w-4 shrink-0 text-terracotta-500" />
              <a href={`mailto:${HOTEL_INFO.email}`} className={FOOTER_LINK_CLASS}>
                {HOTEL_INFO.email}
              </a>
            </li>
            <li className="flex items-center justify-center gap-2.5 md:justify-start">
              <Clock className="h-4 w-4 shrink-0 text-terracotta-500" />
              <span>Kitchen: {HOTEL_INFO.restaurantHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-forest-800 px-4 pt-6 text-center text-xs text-cream-300">
        © {new Date().getFullYear()} {HOTEL_INFO.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
