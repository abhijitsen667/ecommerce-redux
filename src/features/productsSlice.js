import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
} from "@reduxjs/toolkit";

import axios from "axios";

const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Failed to fetch products"
      );
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    loading: false,
    error: null,
    status: "idle",
  }),

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.status = "success";
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.status = "error";
        state.error = action.payload || action.error.message;
      });
  },
});

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
} = productsAdapter.getSelectors(
  (state) => state.products
);

export default productsSlice.reducer;