// src/features/products/productsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/*
  Uses Fake Store API: https://fakestoreapi.com
*/

/* Thunks */
export const fetchProducts = createAsyncThunk(
  "products/fetchList",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message || "Unknown error");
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

/* Slice */
const productsSlice = createSlice({
  name: "products",
  initialState: {
    list: [], // array of products
    byId: {}, // keyed cache { [id]: product }
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    // inside createSlice(..., reducers: { ... })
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
        // cache by id
        action.payload.forEach((p) => (state.byId[p.id] = p));
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })

      // fetchProductById
      .addCase(fetchProductById.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        const p = action.payload;
        state.byId[p.id] = p;
        // ensure item in list (optional)
        if (!state.list.find((x) => x.id === p.id)) state.list.push(p);
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.error = action.payload || action.error.message;
      });
  },
});

export default productsSlice.reducer;
