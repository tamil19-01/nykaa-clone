// src/features/cart/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "nykaa_clone_cart_v1";

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
};

const save = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
};

const initialState = load();

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add(state, action) {
      const item = action.payload;
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        existing.qty = Math.min(existing.qty + (item.qty || 1), 99);
      } else {
        state.items.push({ ...item, qty: item.qty || 1 });
      }
      save(state);
    },
    updateQty(state, action) {
      const { id, qty } = action.payload;
      const it = state.items.find((i) => i.id === id);
      if (it) it.qty = qty;
      save(state);
    },
    remove(state, action) {
      const id = action.payload;
      state.items = state.items.filter((i) => i.id !== id);
      save(state);
    },
    clear(state) {
      state.items = [];
      save(state);
    },
  },
});

export const { add, updateQty, remove, clear } = cartSlice.actions;
export default cartSlice.reducer;
