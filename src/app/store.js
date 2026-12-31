import { configureStore } from '@reduxjs/toolkit';
import bookingReducer from '../redux/booking/bookingSlice';
import offersReducer from '../redux/offers/offersSlice';
import restaurantReducer from '../redux/restaurant/restaurantSlice';
import reviewsReducer from '../redux/reviews/reviewsSlice';
import roomsReducer from '../redux/rooms/roomsSlice';
import uiReducer from '../redux/ui/uiSlice';

export const store = configureStore({
  reducer: {
    booking: bookingReducer,
    rooms: roomsReducer,
    restaurant: restaurantReducer,
    offers: offersReducer,
    reviews: reviewsReducer,
    ui: uiReducer,
  },
});
