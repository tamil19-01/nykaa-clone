import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import productsData from "../../data/products";

/*
  Uses Fake Store API: https://fakestoreapi.com
  Falls back to local dummy data with category/subcategory structure
*/

/* =======================
   Thunks
======================= */

export const fetchProducts = createAsyncThunk(
  "products/fetchList",
  async (_, { rejectWithValue }) => {
    try {
      console.log("Attempting to fetch from fakestore API...");
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      const apiData = await res.json();
      console.log("Successfully fetched from API:", apiData.length, "products");

      // Combine API data with local dummy data
      const combinedData = [...apiData, ...productsData];
      console.log("Local data:", productsData.length, "products");
      console.log("Combined data:", combinedData.length, "products");
      return combinedData;
    } catch (err) {
      console.warn("API failed, falling back to local dummy data:", err.message);
      console.log("Using local data:", productsData.length, "products");
      return productsData;
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message || "Unknown error");
    }
  }
);


/* =======================
   Slice
======================= */

const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    byId: {},
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },

  // ✅ CORRECT reducers placement
  reducers: {
    addLocal: (state, action) => {
      const p = action.payload;
      state.list.unshift(p);
      state.byId[p.id] = p;
    },

    removeLocal: (state, action) => {
      const id = action.payload;
      state.list = state.list.filter((x) => x.id !== id);
      delete state.byId[id];
    },
  },

  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
        action.payload.forEach((p) => {
          state.byId[p.id] = p;
        });
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // fetchProductById
      .addCase(fetchProductById.fulfilled, (state, action) => {
        const p = action.payload;
        state.byId[p.id] = p;
        if (!state.list.find((x) => x.id === p.id)) {
          state.list.push(p);
        }
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  },
});

/* =======================
   Exports
======================= */

export const { addLocal, removeLocal } = productsSlice.actions;
export default productsSlice.reducer;
