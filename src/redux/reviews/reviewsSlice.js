import { createSelector, createSlice } from '@reduxjs/toolkit';
import { categoryScoresData, reviewsData } from '../../data/reviews';

const initialState = {
  reviews: reviewsData,
  categoryScores: categoryScoresData,
  sortOrder: 'newest',
};

const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    setSortOrder(state, action) {
      state.sortOrder = action.payload;
    },
  },
});

export const { setSortOrder } = reviewsSlice.actions;

export const selectSortedReviews = createSelector(
  [(state) => state.reviews.reviews, (state) => state.reviews.sortOrder],
  (reviews, sortOrder) => {
    const copy = [...reviews];
    if (sortOrder === 'highest') {
      return copy.sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date));
    }
    if (sortOrder === 'lowest') {
      return copy.sort((a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date));
    }
    return copy.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
);

export default reviewsSlice.reducer;
