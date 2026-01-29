import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

let user = null;
let token = null;

if (typeof window !== "undefined") {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");

  user = storedUser ? JSON.parse(storedUser) : null;
  token = storedToken || null;
}
const initialState = {
  user,
  token,
  isAuthenticated: !!token,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
        if (typeof window !== "undefined") {
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem(
          "user",
          JSON.stringify(action.payload.user)
        );
      }
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
       Cookies.remove("token");
      
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
