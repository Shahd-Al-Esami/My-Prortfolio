
import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";

const themeSlice = createSlice({
  name: "theme",

  initialState: {
    mode: savedTheme,
  },

  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "light" ? "dark" : "light";

      localStorage.setItem("portfolio-theme", state.mode);
    },

    setTheme: (state, action) => {
      state.mode = action.payload;

      localStorage.setItem("portfolio-theme", state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;

export default themeSlice.reducer;
