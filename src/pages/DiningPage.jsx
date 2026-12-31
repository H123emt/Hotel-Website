import { useSelector } from 'react-redux';
import { BellRing, Clock, Utensils } from 'lucide-react';
import { PageMeta } from '../components/common/PageMeta';
import { MenuFilter } from '../components/restaurant/MenuFilter';
import { MenuItem } from '../components/restaurant/MenuItem';
import { TableReservationForm } from '../components/restaurant/TableReservationForm';
import { selectFilteredMenu } from '../redux/restaurant/restaurantSlice';
import { HOTEL_INFO } from '../utils/constants';

export function DiningPage() {
  const filteredMenu = useSelector(selectFilteredMenu);
  const allMenu = useSelector((state) => state.restaurant.menu);
  const signatureDishes = allMenu.filter((item) => item.isSignature);

  return (
    <>
      <PageMeta
        title="Stay Now Kitchen — Restaurant & Menu"
        description="Fresh homestyle Indian and Odia cuisine at Stay Now Kitchen in Bhubaneswar. Filter by Veg, Non-Veg, Jain, and Spicy, or reserve your table."
      />

      {/* Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
          alt="Freshly cooked dishes served at Stay Now Kitchen"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-5xl">
            Stay Now Kitchen
          </h1>
          <p className="mt-3 max-w-2xl text-base text-cream-100">
            Honest, freshly cooked food you would happily eat every day—from traditional Odia
            Dalma and Chilika prawns to Jain-friendly North Indian classics.
          </p>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-cream-100">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-terracotta-500" />
              Dining Room: {HOTEL_INFO.restaurantHours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BellRing className="h-4 w-4 text-terracotta-500" />
              Room Service: {HOTEL_INFO.roomServiceHours}
            </span>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-bold text-charcoal-900">Chef’s Signature Dishes</h2>
        <p className="mt-1 text-sm text-charcoal-600">
          Guest favorites prepared fresh in small batches every day.
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {signatureDishes.map((dish) => (
            <MenuItem key={dish.id} item={dish} />
          ))}
        </div>
      </section>

      {/* Full Filterable Menu */}
      <section className="border-y border-cream-200 bg-cream-100/50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-bold text-charcoal-900">Full Kitchen Menu</h2>
            <p className="mt-1 text-sm text-charcoal-600">
              Filter by meal category or dietary preference. Dedicated Jain utensils available.
            </p>
          </div>

          <MenuFilter />

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {filteredMenu.length === 0 ? (
              <p className="col-span-full py-10 text-center text-sm text-charcoal-600">
                No dishes match this category and dietary filter.
              </p>
            ) : (
              filteredMenu.map((item) => <MenuItem key={item.id} item={item} />)
            )}
          </div>
        </div>
      </section>

      {/* Room Service Note + Table Reservation */}
      <section id="reserve" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-cream-200 bg-forest-50 p-6 lg:col-span-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-700 text-white">
              <Utensils className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
              In-Room Dining &amp; Early Breakfast
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
              Staying in? Order any dish from our menu to your room between{' '}
              <strong>{HOTEL_INFO.roomServiceHours}</strong> at the exact same menu price—zero
              extra tray charge.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-700">
              Catching an early flight or train? Request a packed breakfast box at the front desk by
              9 PM the night before.
            </p>
          </div>

          <div className="lg:col-span-2">
            <TableReservationForm />
          </div>
        </div>
      </section>
    </>
  );
}
