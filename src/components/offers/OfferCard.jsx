import { Check } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export function OfferCard({ offer, onBookOffer }) {
  return (
    <Card hover className="flex flex-col overflow-hidden">
      <div className="relative aspect-[16/9] overflow-hidden bg-cream-100">
        <img
          src={offer.image}
          alt={offer.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="terracotta">{offer.badge}</Badge>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-serif text-xl font-semibold text-charcoal-900">{offer.title}</h3>
            <p className="mt-1 text-xs font-medium text-forest-700">
              {offer.roomType} · {offer.validDays}
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-forest-50 px-2.5 py-1 text-xs font-bold text-forest-800">
            Save {formatINR(offer.discountAmount)}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{offer.summary}</p>

        <ul className="mt-4 space-y-1.5 border-t border-cream-100 pt-3 text-xs text-charcoal-700">
          {offer.includes.map((perk) => (
            <li key={perk} className="flex items-start gap-1.5">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" />
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <Button
            type="button"
            variant="primary"
            className="w-full"
            onClick={() => onBookOffer(offer)}
          >
            Book This Offer
          </Button>
        </div>
      </div>
    </Card>
  );
}
