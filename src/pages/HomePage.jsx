import { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  ArrowRight,
  Car,
  CheckCircle2,
  Coffee,
  MapPin,
  ShieldCheck,
  Utensils,
  Wifi,
} from 'lucide-react';
import { BookingSummary } from '../components/booking/BookingSummary';
import { RoomCard } from '../components/booking/RoomCard';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { PageMeta } from '../components/common/PageMeta';
import { MenuItem } from '../components/restaurant/MenuItem';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { useBooking } from '../hooks/useBooking';
import { HOTEL_INFO } from '../utils/constants';

export function HomePage() {
  const rooms = useSelector((state) => state.rooms.rooms);
  const menu = useSelector((state) => state.restaurant.menu);
  const reviews = useSelector((state) => state.reviews.reviews);
  const { chooseRoom, clearBooking } = useBooking();

  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const featuredRooms = rooms.filter((r) => r.featured).slice(0, 3);
  const signatureDishes = menu.filter((m) => m.isSignature).slice(0, 3);
  const topReviews = reviews.slice(0, 3);

  const handleSelectRoom = (room) => {
    chooseRoom(room);
    setBookingModalOpen(true);
  };

  return (
    <>
      <PageMeta
        title="Comfortable Stays & Homestyle Dining in Bhubaneswar"
        description="Book directly at Stay Now Hotel & Kitchen in Saheed Nagar, Bhubaneswar. Clean rooms, transparent INR pricing with free breakfast, and an in-house restaurant."
      />

      {/* Hero Section */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
          alt="Warm and welcoming lobby and rooms at Stay Now Hotel Bhubaneswar"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl font-bold leading-tight text-white sm:text-5xl">
              {HOTEL_INFO.tagline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-cream-100 sm:text-lg">
              Clean, quiet rooms for business travelers and families—paired with an in-house
              kitchen cooking fresh homestyle &amp; Odia meals all day. One honest nightly price,
              breakfast included.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/rooms" variant="secondary" size="lg" magnetic>
                Explore Rooms
              </Button>
              <Button
                to="/dining"
                variant="outline"
                size="lg"
                magnetic
                className="border-cream-200 text-white hover:bg-white/10"
              >
                View Kitchen Menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-600">
              Rest Easy
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-charcoal-900">
              Rooms Built for Real Comfort
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal-600">
              Every room includes complimentary morning breakfast, fast Wi-Fi, and one clear final
              price per night.
            </p>
          </div>
          <Button to="/rooms" variant="outline" size="sm">
            Compare All 5 Rooms <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredRooms.map((room) => (
            <RoomCard key={room.id} room={room} onSelectRoom={handleSelectRoom} />
          ))}
        </div>
      </section>

      {/* Eat Well Teaser */}
      <section className="border-y border-cream-200 bg-cream-100/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-forest-700">
                Stay Now Kitchen
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-charcoal-900">
                Eat Well, Without Stepping Out
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-charcoal-600">
                Cooked fresh in small batches—from authentic Odia Dalma and Chilika prawns to
                comforting Jain &amp; North Indian classics.
              </p>
            </div>
            <div className="flex gap-3">
              <Button to="/dining" variant="primary" size="sm">
                Full Menu
              </Button>
              <Button to="/dining#reserve" variant="outline" size="sm">
                Reserve a Table
              </Button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {signatureDishes.map((dish) => (
              <MenuItem key={dish.id} item={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-charcoal-900">
            Practical Essentials Included
          </h2>
          <p className="mt-2 text-sm text-charcoal-600">
            No gimmicks—just the amenities business travelers and families actually rely on.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { icon: Wifi, label: '100 Mbps Wi-Fi' },
            { icon: Coffee, label: 'Free Breakfast' },
            { icon: Car, label: 'Free Parking' },
            { icon: Utensils, label: 'Room Service' },
            { icon: CheckCircle2, label: 'Banquet Hall (60)' },
            { icon: ShieldCheck, label: '24×7 Power Backup' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-cream-200 bg-white p-5 text-center shadow-soft"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-50 text-forest-700">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold text-charcoal-800">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="border-t border-cream-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-bold text-charcoal-900">
                What Guests Say About Staying With Us
              </h2>
              <p className="mt-1 text-sm text-charcoal-600">
                4.8 average across Cleanliness, Food, Staff Warmth, and Value.
              </p>
            </div>
            <Button to="/reviews" variant="outline" size="sm">
              Read All Reviews
            </Button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {topReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>

      {/* Location Teaser */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border border-cream-200 bg-cream-100/60 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-forest-700">
              Central Saheed Nagar
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-charcoal-900">
              10 Mins from Railway Station, 14 Mins from Airport
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
              Located right off Janpath Road in Saheed Nagar—close to offices, Esplanade One Mall,
              and Lingaraj Temple, yet tucked into a quiet lane for uninterrupted sleep.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-charcoal-800">
              <MapPin className="h-4 w-4 text-terracotta-600" />
              <span>{HOTEL_INFO.address}</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/contactus" variant="primary" size="md">
                Directions &amp; Landmarks
              </Button>
              <Button href={HOTEL_INFO.phoneHref} variant="outline" size="md">
                Call Front Desk
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-cream-200 bg-white shadow-soft">
            <iframe
              title="Stay Now Hotel Bhubaneswar Location Map"
              src="https://www.google.com/maps?q=Saheed+Nagar+Bhubaneswar+Odisha&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Modal
        isOpen={bookingModalOpen}
        onClose={() => {
          setBookingModalOpen(false);
          clearBooking();
        }}
        title="Complete Your Direct Booking"
      >
        <BookingSummary
          onClose={() => {
            setBookingModalOpen(false);
            clearBooking();
          }}
        />
      </Modal>
    </>
  );
}
