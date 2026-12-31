import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { ArrowLeft, BedDouble, Check, Eye, Maximize2, ShieldCheck, Users } from 'lucide-react';
import { BookingSummary } from '../components/booking/BookingSummary';
import { BookingWidget } from '../components/booking/BookingWidget';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Modal } from '../components/common/Modal';
import { PageMeta } from '../components/common/PageMeta';
import { useBooking } from '../hooks/useBooking';
import { formatINR } from '../utils/formatters';

export function RoomDetailPage() {
  const { slug } = useParams();
  const rooms = useSelector((state) => state.rooms.rooms);
  const room = rooms.find((r) => r.slug === slug);
  const { clearBooking } = useBooking();

  const [activeImage, setActiveImage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  if (!room) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-charcoal-900">Room Not Found</h1>
        <p className="mt-2 text-sm text-charcoal-600">
          The room you are looking for is not available.
        </p>
        <Button to="/rooms" variant="primary" className="mt-6">
          Browse All Rooms
        </Button>
      </div>
    );
  }

  return (
    <>
      <PageMeta title={room.name} description={room.shortDescription} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Button to="/rooms" variant="ghost" size="sm" className="mb-4">
          <ArrowLeft className="h-4 w-4" />
          Back to All Rooms
        </Button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left 2 Columns: Gallery & Details */}
          <div className="space-y-6 lg:col-span-2">
            <div>
              <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-cream-200 bg-cream-100">
                <img
                  src={room.images[activeImage] || room.images[0]}
                  alt={`${room.name} view ${activeImage + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex gap-3 overflow-x-auto">
                {room.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      activeImage === idx ? 'border-forest-700' : 'border-transparent opacity-75'
                    }`}
                  >
                    <img src={img} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="green">Free Breakfast Included</Badge>
                <Badge variant="neutral">{room.view}</Badge>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-bold text-charcoal-900">{room.name}</h1>
              <p className="mt-1 text-base text-charcoal-600">{room.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-4 border-y border-cream-200 py-4 text-sm text-charcoal-800">
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="h-4 w-4 text-forest-700" />
                  {room.sizeSqFt} sq.ft
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4 text-forest-700" />
                  {room.bedType}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-forest-700" />
                  Up to {room.maxOccupancy} guests
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-4 w-4 text-forest-700" />
                  {room.view}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-charcoal-700">{room.description}</p>
            </div>

            <div>
              <h2 className="font-serif text-xl font-semibold text-charcoal-900">
                Room Amenities
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-sm text-charcoal-700">
                    <Check className="h-4 w-4 shrink-0 text-forest-700" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="border-forest-200 bg-forest-50/60 p-5">
              <div className="flex items-center gap-2 font-serif text-lg font-semibold text-forest-900">
                <ShieldCheck className="h-5 w-5 text-forest-700" />
                <h2>Room Policies &amp; Direct Booking Terms</h2>
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-charcoal-700">
                {room.policies.map((policy) => (
                  <li key={policy}>• {policy}</li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Right Column: Price + Pre-filled Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-4">
              <Card className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">
                  Final Direct Rate
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-forest-800">
                    {formatINR(room.price)}
                  </span>
                  <span className="text-sm text-charcoal-600">/ night (all-in)</span>
                </div>
                <p className="mt-1 text-xs text-forest-700">
                  Includes morning breakfast &amp; free 24-hr cancellation
                </p>
              </Card>

              <BookingWidget
                compact
                preselectedRoom={room}
                onBookRoom={() => setModalOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          clearBooking();
        }}
        title={`Book ${room.name}`}
      >
        <BookingSummary
          onClose={() => {
            setModalOpen(false);
            clearBooking();
          }}
        />
      </Modal>
    </>
  );
}
