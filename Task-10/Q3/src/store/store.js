import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice.js";
import productsReducer from "../features/products/productsSlice.js";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    products: productsReducer,
  },
});
