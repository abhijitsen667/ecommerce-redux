import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/productsSlice";
import cartReducer from "../features/cartSlice";
import authReducer from "../features/authSlice";
import ordersReducer from "../features/ordersSlice";

import loggerMiddleware from "../middleware/loggerMiddleware";

const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

export default store;