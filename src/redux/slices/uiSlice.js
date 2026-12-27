
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isMenuOpen: false,
  isCommandPaletteOpen: false,
  activeModal: null,
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    toggleMenu: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },

    closeMenu: (state) => {
      state.isMenuOpen = false;
    },

    setCommandPalette: (state, action) => {
      state.isCommandPaletteOpen = action.payload;
    },

    openModal: (state, action) => {
      state.activeModal = action.payload;
    },

    closeModal: (state) => {
      state.activeModal = null;
    },

    showToast: (state, action) => {
      state.toast = action.payload;
    },

    clearToast: (state) => {
      state.toast = null;
    },
  },
});

export const {
  toggleMenu,
  closeMenu,
  setCommandPalette,
  openModal,
  closeModal,
  showToast,
  clearToast,
} = uiSlice.actions;

export default uiSlice.reducer;
