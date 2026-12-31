import { Star } from 'lucide-react';
import { formatDisplayDate } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';

export function ReviewCard({ review }) {
  return (
    <Card className="flex flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 text-terracotta-600" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-4 w-4 ${idx < review.rating ? 'fill-current' : 'text-cream-300'}`}
              />
            ))}
          </div>
          <Badge variant="neutral">{review.tripType}</Badge>
        </div>

        <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
          {review.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-600">“{review.comment}”</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-cream-100 pt-3 text-xs text-charcoal-500">
        <div>
          <span className="font-semibold text-charcoal-800">{review.guestName}</span>
          <span> · {review.city}</span>
        </div>
        <span>
          {review.roomStayed} · {formatDisplayDate(review.date)}
        </span>
      </div>
    </Card>
  );
}
