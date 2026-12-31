import { createSelector, createSlice } from '@reduxjs/toolkit';
import { menuData } from '../../data/menu';
import { getDateInputValue } from '../../utils/formatters';

const initialState = {
  menu: menuData,
  category: 'All',
  dietary: 'All',
  searchQuery: '',
  tableReservation: {
    name: '',
    date: getDateInputValue(0),
    time: '7:30 PM',
    partySize: 2,
    phone: '',
  },
  reservationConfirmed: false,
};

const restaurantSlice = createSlice({
  name: 'restaurant',
  initialState,
  reducers: {
    setCategory(state, action) {
      state.category = action.payload;
    },
    setDietary(state, action) {
      state.dietary = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    submitReservation(state, action) {
      state.tableReservation = { ...state.tableReservation, ...action.payload };
      state.reservationConfirmed = true;
    },
    resetReservation(state) {
      state.tableReservation = initialState.tableReservation;
      state.reservationConfirmed = false;
    },
  },
});

export const { setCategory, setDietary, setSearchQuery, submitReservation, resetReservation } =
  restaurantSlice.actions;

export const selectFilteredMenu = createSelector(
  [
    (state) => state.restaurant.menu,
    (state) => state.restaurant.category,
    (state) => state.restaurant.dietary,
    (state) => state.restaurant.searchQuery,
  ],
  (menu, category, dietary, searchQuery) => {
    const q = searchQuery.trim().toLowerCase();
    return menu.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      const matchesDietary =
        dietary === 'All' ||
        (dietary === 'Spicy' ? item.isSpicy : item.dietary.includes(dietary));
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCategory && matchesDietary && matchesSearch;
    });
  }
);

export default restaurantSlice.reducer;
