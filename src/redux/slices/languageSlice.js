
import { createSlice } from "@reduxjs/toolkit";

const savedLanguage = localStorage.getItem("portfolio-language") || "en";

const languageSlice = createSlice({
  name: "language",

  initialState: {
    current: savedLanguage,
  },

  reducers: {
    toggleLanguage: (state) => {
      state.current = state.current === "en" ? "ar" : "en";

      localStorage.setItem("portfolio-language", state.current);
    },

    setLanguage: (state, action) => {
      state.current = action.payload;

      localStorage.setItem("portfolio-language", state.current);
    },
  },
});

export const { toggleLanguage, setLanguage } = languageSlice.actions;

export default languageSlice.reducer;
