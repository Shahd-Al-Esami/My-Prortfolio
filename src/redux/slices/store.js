
import { configureStore } from "@reduxjs/toolkit";

import themeReducer from "./themeSlice";
import languageReducer from "./languageSlice";
import uiReducer from "./uiSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    language: languageReducer,
    ui: uiReducer,
  },
});
