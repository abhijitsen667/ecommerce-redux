import { createSlice } from "@reduxjs/toolkit";

const savedOrders = localStorage.getItem("orders");

const initialState = {
  orders: savedOrders ? JSON.parse(savedOrders) : [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    placeOrder: (state, action) => {
      const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: action.payload.items,
        subtotal: action.payload.subtotal,
        discount: action.payload.discount,
        tax: action.payload.tax,
        total: action.payload.total,
        status: "Confirmed",
      };

      state.orders.unshift(newOrder);

      localStorage.setItem(
        "orders",
        JSON.stringify(state.orders)
      );
    },
  },
});

export const { placeOrder } = ordersSlice.actions;

export default ordersSlice.reducer;