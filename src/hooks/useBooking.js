import { useDispatch, useSelector } from 'react-redux';
import {
  resetBooking,
  selectRoom,
  setSearchParams,
  submitBooking,
} from '../redux/booking/bookingSlice';
import { calculateNights } from '../utils/formatters';

/**
 * Custom hook encapsulating booking state, derived totals, and Redux actions.
 */
export function useBooking() {
  const dispatch = useDispatch();
  const { searchParams, selectedRoom, bookingDraft, bookingConfirmed, confirmationId } =
    useSelector((state) => state.booking);
  const { activeOffer } = useSelector((state) => state.offers);

  const nights = calculateNights(searchParams.checkIn, searchParams.checkOut);
  const nightlyRate = selectedRoom ? selectedRoom.price : 0;
  const offerSavings = activeOffer?.discountAmount || 0;
  const totalAmount = Math.max(0, nightlyRate * nights - offerSavings);

  return {
    searchParams,
    selectedRoom,
    bookingDraft,
    bookingConfirmed,
    confirmationId,
    activeOffer,
    nights,
    totalAmount,
    updateSearchParams: (params) => dispatch(setSearchParams(params)),
    chooseRoom: (room) => dispatch(selectRoom(room)),
    confirmBooking: (guestDetails) => dispatch(submitBooking(guestDetails)),
    clearBooking: () => dispatch(resetBooking()),
  };
}
