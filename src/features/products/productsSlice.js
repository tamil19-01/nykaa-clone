import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/*
  Uses Fake Store API: https://fakestoreapi.com
*/

/* =======================
   Thunks
======================= */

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
