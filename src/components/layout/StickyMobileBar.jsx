import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOTEL_INFO } from '../../utils/constants';

export function StickyMobileBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-cream-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
      role="navigation"
      aria-label="Quick mobile actions"
    >
      <Link
        to="/rooms"
        className="flex flex-col items-center justify-center gap-1 bg-forest-700 py-2.5 text-xs font-semibold text-white"
      >
        <CalendarCheck className="h-4 w-4" />
        <span>Book Now</span>
      </Link>
      <a
        href={HOTEL_INFO.phoneHref}
        className="flex flex-col items-center justify-center gap-1 border-r border-cream-200 py-2.5 text-xs font-medium text-charcoal-800 hover:bg-cream-50"
      >
        <Phone className="h-4 w-4 text-forest-700" />
        <span>Call Desk</span>
      </a>
      <a
        href={HOTEL_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium text-charcoal-800 hover:bg-cream-50"
      >
        <MessageCircle className="h-4 w-4 text-emerald-700" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
