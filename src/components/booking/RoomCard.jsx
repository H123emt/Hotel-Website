import { useRef, useState } from 'react';
import { BedDouble, Check, Maximize2, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/formatters';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { SkeletonImage } from '../common/SkeletonImage';

export function RoomCard({ room, onSelectRoom }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(y * 4), ry: x * 4 });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="h-full transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <Card hover className="flex h-full flex-col overflow-hidden">
        <Link to={`/rooms/${room.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-cream-100">
          <SkeletonImage
            src={room.images[0]}
            alt={`${room.name} at Stay Now Hotel`}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          {room.breakfastIncluded && (
            <div className="absolute left-3 top-3">
              <Badge variant="green">Free Breakfast Included</Badge>
            </div>
          )}
        </Link>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link to={`/rooms/${room.slug}`} className="hover:text-forest-700">
                <h3 className="font-serif text-xl font-semibold text-charcoal-900">{room.name}</h3>
              </Link>
              <p className="mt-1 text-xs text-charcoal-600">{room.subtitle}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-forest-800">{formatINR(room.price)}</p>
              <p className="text-[11px] text-charcoal-500">per night · all-in</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3 border-y border-cream-100 py-3 text-xs text-charcoal-700">
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="h-3.5 w-3.5 text-forest-700" />
              {room.sizeSqFt} sq.ft
            </span>
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5 text-forest-700" />
              {room.bedType}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-forest-700" />
              Up to {room.maxOccupancy} guests
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-charcoal-600">{room.shortDescription}</p>

          <ul className="mt-3 space-y-1 text-xs text-charcoal-700">
            {room.amenities.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-forest-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-2.5 pt-5">
            <Button to={`/rooms/${room.slug}`} variant="outline" size="sm" className="flex-1">
              View Details
            </Button>
            {onSelectRoom && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                className="flex-1"
                onClick={() => onSelectRoom(room)}
              >
                Book Now
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
