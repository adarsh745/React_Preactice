import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../slices/newsSlice";

 export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

