import { Flame } from 'lucide-react';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Card } from '../common/Card';
import { SkeletonImage } from '../common/SkeletonImage';

export function MenuItem({ item }) {
  const isVeg = item.dietary.includes('Veg');
  const isJain = item.dietary.includes('Jain');

  return (
    <Card hover className="flex flex-col overflow-hidden sm:flex-row">
      <div className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-cream-100 sm:aspect-square sm:w-36">
        <SkeletonImage src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-charcoal-900">{item.name}</h3>
            <span className="shrink-0 font-semibold text-forest-800">{formatINR(item.price)}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-charcoal-600">{item.description}</p>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Badge variant={isVeg ? 'veg' : 'nonveg'}>{isVeg ? 'Veg' : 'Non-Veg'}</Badge>
          {isJain && <Badge variant="jain">Jain Option</Badge>}
          {item.isSpicy && (
            <Badge variant="spicy">
              <Flame className="h-3 w-3" />
              Spicy
            </Badge>
          )}
          {item.isSignature && <Badge variant="terracotta">Chef Signature</Badge>}
        </div>
      </div>
    </Card>
  );
}
