import { createSlice } from '@reduxjs/toolkit';
import { offersData } from '../../data/offers';

const initialState = {
  offers: offersData,
  activeOffer: null,
};

const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    selectOffer(state, action) {
      state.activeOffer = action.payload;
    },
    applyOffer(state, action) {
      const offer = state.offers.find((item) => item.id === action.payload);
      state.activeOffer = offer || null;
    },
    clearOffer(state) {
      state.activeOffer = null;
    },
  },
});

export const { selectOffer, applyOffer, clearOffer } = offersSlice.actions;

export default offersSlice.reducer;
