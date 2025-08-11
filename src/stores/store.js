// store.js
import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../counter/todoSlice"; // Adjust the path as necessary

export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
});
