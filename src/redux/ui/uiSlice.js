import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mobileMenuOpen: false,
  activeModal: null,
  modalPayload: null,
  galleryFilter: 'All',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu(state, action) {
      state.mobileMenuOpen =
        typeof action.payload === 'boolean' ? action.payload : !state.mobileMenuOpen;
    },
    openModal(state, action) {
      if (typeof action.payload === 'string') {
        state.activeModal = action.payload;
        state.modalPayload = null;
      } else {
        state.activeModal = action.payload.name;
        state.modalPayload = action.payload.payload ?? null;
      }
    },
    closeModal(state) {
      state.activeModal = null;
      state.modalPayload = null;
    },
    setGalleryFilter(state, action) {
      state.galleryFilter = action.payload;
    },
  },
});

export const { toggleMobileMenu, openModal, closeModal, setGalleryFilter } = uiSlice.actions;

export default uiSlice.reducer;
