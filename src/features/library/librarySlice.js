import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  library: null,
  isSet: null,
};

const authSlice = createSlice({
  name: "library",
  initialState,
  reducers: {
    setLibrary: (state, action) => {
      state.library = action.payload.library;
      state.isSet = true;
      localStorage.setItem("library", JSON.stringify(action.payload.library));
    },
    removeLibrary: (state) => {
      state.library = null;
      state.isSet = null;
      localStorage.removeItem("library");
    },
  },
});

export const { setLibrary, removeLibrary } = authSlice.actions;
export default authSlice.reducer;
