import { createSelector, createSlice } from '@reduxjs/toolkit';
import { roomsData } from '../../data/rooms';

const initialState = {
  rooms: roomsData,
  filters: {
    priceRange: 6000,
    occupancy: 1,
    bedType: 'All',
  },
};

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters(state) {
      state.filters = initialState.filters;
    },
  },
});

export const { setFilter, clearFilters } = roomsSlice.actions;

export const selectRoomsState = (state) => state.rooms;

export const selectFilteredRooms = createSelector(
  [(state) => state.rooms.rooms, (state) => state.rooms.filters],
  (rooms, filters) =>
    rooms.filter((room) => {
      const matchesPrice = room.price <= filters.priceRange;
      const matchesOccupancy = room.maxOccupancy >= Number(filters.occupancy);
      const matchesBed =
        filters.bedType === 'All' || room.bedType.toLowerCase().includes(filters.bedType.toLowerCase());
      return matchesPrice && matchesOccupancy && matchesBed;
    })
);

export default roomsSlice.reducer;
