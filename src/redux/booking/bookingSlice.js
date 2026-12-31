import { createSlice } from '@reduxjs/toolkit';
import { getDateInputValue } from '../../utils/formatters';

const initialState = {
  searchParams: {
    checkIn: getDateInputValue(1),
    checkOut: getDateInputValue(2),
    guests: 2,
    roomType: 'All Rooms',
  },
  selectedRoom: null,
  bookingDraft: {
    guestName: '',
    guestEmail: '',
    guestPhone: '',
    specialRequests: '',
    offerTitle: '',
    discountAmount: 0,
  },
  bookingConfirmed: false,
  confirmationId: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setSearchParams(state, action) {
      state.searchParams = { ...state.searchParams, ...action.payload };
    },
    selectRoom(state, action) {
      state.selectedRoom = action.payload;
      state.bookingConfirmed = false;
    },
    setBookingDraft(state, action) {
      state.bookingDraft = { ...state.bookingDraft, ...action.payload };
    },
    submitBooking(state, action) {
      state.bookingDraft = { ...state.bookingDraft, ...action.payload };
      state.bookingConfirmed = true;
      state.confirmationId = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
    },
    resetBooking(state) {
      state.selectedRoom = null;
      state.bookingConfirmed = false;
      state.confirmationId = null;
      state.bookingDraft = initialState.bookingDraft;
    },
  },
});

export const {
  setSearchParams,
  selectRoom,
  setBookingDraft,
  submitBooking,
  resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
