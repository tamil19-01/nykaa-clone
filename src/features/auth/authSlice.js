import { createSlice } from "@reduxjs/toolkit";

const KEY = "nykaa_clone_auth_v1";

const load = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : { user: null };
  } catch { return { user: null }; }
};
const save = (state) => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
};

const initialState = load();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      // action.payload = { username, isAdmin }
      state.user = action.payload;
      save(state);
    },
    logout(state) {
      state.user = null;
      save(state);
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
