import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    const response = await fetch("/products.json");

    if (!response.ok) {
      return rejectWithValue(`The product list could not be loaded (HTTP ${response.status}).`);
    }

    const products = await response.json();
    if (!Array.isArray(products)) {
      return rejectWithValue("The product API returned an invalid response.");
    }

    return products;
  },
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload ?? action.error.message ?? "An unexpected error occurred.";
      });
  },
});

export default productsSlice.reducer;
