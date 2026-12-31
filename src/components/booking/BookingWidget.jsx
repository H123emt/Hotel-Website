import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, BedDouble } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { useBooking } from '../../hooks/useBooking';
import { setFilter } from '../../redux/rooms/roomsSlice';
import { ROOM_TYPES } from '../../utils/constants';
import { getDateInputValue } from '../../utils/formatters';
import { validateDateRange } from '../../utils/validators';
import { Button } from '../common/Button';

export function BookingWidget({ compact = false, preselectedRoom = null, onBookRoom }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { searchParams, updateSearchParams, chooseRoom } = useBooking();

  const [checkIn, setCheckIn] = useState(searchParams.checkIn || getDateInputValue(1));
  const [checkOut, setCheckOut] = useState(searchParams.checkOut || getDateInputValue(2));
  const [guests, setGuests] = useState(searchParams.guests || 2);
  const [roomType, setRoomType] = useState(
    preselectedRoom ? preselectedRoom.category : searchParams.roomType || 'All Rooms'
  );
  const [dateError, setDateError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateDateRange(checkIn, checkOut);
    if (err) {
      setDateError(err);
      return;
    }
    setDateError('');
    updateSearchParams({
      checkIn,
      checkOut,
      guests: Number(guests),
      roomType,
    });
    dispatch(setFilter({ occupancy: Number(guests) }));

    if (preselectedRoom && onBookRoom) {
      chooseRoom(preselectedRoom);
      onBookRoom();
      return;
    }
    navigate('/rooms');
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Check room availability"
      className={`rounded-2xl border border-cream-200 bg-white p-4 shadow-card sm:p-5 ${
        compact ? '' : 'lg:p-6'
      }`}
    >
      <div
        className={`grid gap-3 ${
          compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 lg:items-end'
        }`}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="bw-checkin" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-600">
            <Calendar className="h-3.5 w-3.5 text-forest-700" />
            Check-In
          </label>
          <input
            id="bw-checkin"
            type="date"
            min={getDateInputValue(0)}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="rounded-lg border border-cream-300 bg-cream-50/50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="bw-checkout" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-600">
            <Calendar className="h-3.5 w-3.5 text-forest-700" />
            Check-Out
          </label>
          <input
            id="bw-checkout"
            type="date"
            min={checkIn || getDateInputValue(1)}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded-lg border border-cream-300 bg-cream-50/50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="bw-guests" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-600">
            <Users className="h-3.5 w-3.5 text-forest-700" />
            Guests
          </label>
          <select
            id="bw-guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="rounded-lg border border-cream-300 bg-cream-50/50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
          >
            <option value={1}>1 Guest</option>
            <option value={2}>2 Guests</option>
            <option value={3}>3 Guests</option>
            <option value={4}>4 Guests</option>
          </select>
        </div>

        {!preselectedRoom && (
          <div className="flex flex-col gap-1">
            <label htmlFor="bw-roomtype" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-600">
              <BedDouble className="h-3.5 w-3.5 text-forest-700" />
              Room Type
            </label>
            <select
              id="bw-roomtype"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="rounded-lg border border-cream-300 bg-cream-50/50 px-3 py-2.5 text-sm text-charcoal-900 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/20"
            >
              {ROOM_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        )}

        <Button type="submit" variant="primary" size="lg" className="w-full">
          {preselectedRoom ? 'Book This Room' : 'Check Availability'}
        </Button>
      </div>

      {dateError && (
        <p role="alert" className="mt-2.5 text-xs font-medium text-terracotta-700">
          {dateError}
        </p>
      )}
    </form>
  );
}
