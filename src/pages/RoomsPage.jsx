import { useState } from 'react';
import { Check, RotateCcw, Tag } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { BookingSummary } from '../components/booking/BookingSummary';
import { BookingWidget } from '../components/booking/BookingWidget';
import { RoomCard } from '../components/booking/RoomCard';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Modal } from '../components/common/Modal';
import { PageMeta } from '../components/common/PageMeta';
import { clearOffer } from '../redux/offers/offersSlice';
import { useBooking } from '../hooks/useBooking';
import { useFilter } from '../hooks/useFilter';
import { formatINR } from '../utils/formatters';

export function RoomsPage() {
  const dispatch = useDispatch();
  const { filters, filteredRooms, allRooms, updateFilter, resetFilters } = useFilter();
  const { chooseRoom, activeOffer, clearBooking } = useBooking();
  const [modalOpen, setModalOpen] = useState(false);

  const handleSelectRoom = (room) => {
    chooseRoom(room);
    setModalOpen(true);
  };

  return (
    <>
      <PageMeta
        title="Rooms & Transparent Rates"
        description="Browse and compare 5 clean, comfortable room categories at Stay Now Hotel Bhubaneswar. All-inclusive INR rates with free breakfast."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-14 text-white sm:py-20">
        <img
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80"
          alt="Spacious and comfortable guest room at Stay Now Hotel"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">
            Rooms &amp; Direct Rates
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            One final nightly price in INR (₹) with breakfast included. No hidden service charges.
          </p>
        </div>
      </section>

      {/* Availability Search */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8" aria-label="Check availability">
        <BookingWidget />
      </section>

      {activeOffer && (
        <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-forest-200 bg-forest-50 px-4 py-3 text-sm text-forest-900">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-forest-700" />
              <span>
                Active Offer Applied: <strong>{activeOffer.title}</strong> (Save{' '}
                {formatINR(activeOffer.discountAmount)} at checkout)
              </span>
            </div>
            <button
              type="button"
              onClick={() => dispatch(clearOffer())}
              className="text-xs font-semibold text-forest-800 underline hover:text-forest-900"
            >
              Remove offer
            </button>
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Filter Sidebar */}
          <aside className="lg:col-span-1" aria-label="Room filters">
            <Card className="sticky top-28 p-5">
              <div className="flex items-center justify-between border-b border-cream-200 pb-3">
                <h2 className="font-serif text-lg font-semibold text-charcoal-900">Filter Rooms</h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-forest-700 hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              </div>

              <div className="mt-4 space-y-5">
                <div>
                  <div className="flex justify-between text-sm font-medium text-charcoal-800">
                    <label htmlFor="filter-price">Max Price / Night</label>
                    <span className="text-forest-800">{formatINR(filters.priceRange)}</span>
                  </div>
                  <input
                    id="filter-price"
                    type="range"
                    min={2500}
                    max={6000}
                    step={200}
                    value={filters.priceRange}
                    onChange={(e) => updateFilter({ priceRange: Number(e.target.value) })}
                    className="mt-2 w-full accent-forest-700"
                  />
                  <div className="flex justify-between text-[11px] text-charcoal-500">
                    <span>₹2,500</span>
                    <span>₹6,000</span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="filter-occupancy"
                    className="block text-sm font-medium text-charcoal-800"
                  >
                    Minimum Guests
                  </label>
                  <select
                    id="filter-occupancy"
                    value={filters.occupancy}
                    onChange={(e) => updateFilter({ occupancy: Number(e.target.value) })}
                    className="mt-1.5 w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-sm text-charcoal-900"
                  >
                    <option value={1}>1+ Guest</option>
                    <option value={2}>2+ Guests</option>
                    <option value={3}>3+ Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-bed"
                    className="block text-sm font-medium text-charcoal-800"
                  >
                    Bed Type
                  </label>
                  <select
                    id="filter-bed"
                    value={filters.bedType}
                    onChange={(e) => updateFilter({ bedType: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-cream-300 bg-white px-3 py-2 text-sm text-charcoal-900"
                  >
                    <option value="All">All Bed Types</option>
                    <option value="Queen">Queen Bed</option>
                    <option value="King">King Bed</option>
                    <option value="Twin">Twin Beds</option>
                    <option value="Sofa">King + Sofa Bed</option>
                  </select>
                </div>
              </div>
            </Card>
          </aside>

          {/* Rooms Grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-charcoal-600">
                Showing <strong>{filteredRooms.length}</strong> of {allRooms.length} rooms
              </p>
            </div>

            {filteredRooms.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-base font-medium text-charcoal-800">
                  No rooms match your current filters.
                </p>
                <Button variant="outline" size="sm" className="mt-4" onClick={resetFilters}>
                  Clear All Filters
                </Button>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} onSelectRoom={handleSelectRoom} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Room Comparison Table */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-2xl font-bold text-charcoal-900">
          Quick Room Comparison
        </h2>
        <p className="mt-1 text-sm text-charcoal-600">
          Compare space, bedding, capacity, and nightly rates side by side.
        </p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-cream-200 bg-white shadow-soft">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-cream-200 bg-cream-100/70 text-xs font-semibold uppercase tracking-wider text-charcoal-700">
              <tr>
                <th className="px-4 py-3.5">Room Type</th>
                <th className="px-4 py-3.5">Size</th>
                <th className="px-4 py-3.5">Bed Type</th>
                <th className="px-4 py-3.5">Max Guests</th>
                <th className="px-4 py-3.5">Key Highlights</th>
                <th className="px-4 py-3.5 text-right">Final Price / Night</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {allRooms.map((room) => (
                <tr key={room.id} className="hover:bg-cream-50/70">
                  <td className="px-4 py-3.5 font-semibold text-charcoal-900">{room.name}</td>
                  <td className="px-4 py-3.5 text-charcoal-700">{room.sizeSqFt} sq.ft</td>
                  <td className="px-4 py-3.5 text-charcoal-700">{room.bedType}</td>
                  <td className="px-4 py-3.5 text-charcoal-700">{room.maxOccupancy} Guests</td>
                  <td className="px-4 py-3.5 text-xs text-charcoal-600">
                    <span className="inline-flex items-center gap-1 text-forest-800">
                      <Check className="h-3.5 w-3.5" /> Free Breakfast
                    </span>{' '}
                    · {room.view}
                  </td>
                  <td className="px-4 py-3.5 text-right font-bold text-forest-800">
                    {formatINR(room.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          clearBooking();
        }}
        title="Complete Your Direct Booking"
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
