// src/features/wishlist/wishlistSlice.js
import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "nykaa_clone_wishlist_v1";

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { ids: [] };
  } catch {
    return { ids: [] };
  }
};

const save = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
};

const initialState = load();

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggle(state, action) {
      const id = action.payload;
      const idx = state.ids.indexOf(id);
      if (idx === -1) state.ids.push(id);
      else state.ids.splice(idx, 1);
      save(state);
    },
    clear(state) {
      state.ids = [];
      save(state);
    },
  },
});

export const { toggle, clear } = wishlistSlice.actions;
export default wishlistSlice.reducer;
