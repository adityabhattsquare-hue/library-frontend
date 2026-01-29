import { configureStore } from "@reduxjs/toolkit";

import authReducer from "@/features/auth/authSlice";
import { authApi } from "@/features/auth/authApi";
import { studentApi } from "@/features/student/studentApi";
import { feeApi } from "@/features/fee/feeApi";
import { libraryApi } from "@/features/library/libraryApi";
import { seatApi } from "@/features/seats/seatApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,

    // RTK Query reducers
    [authApi.reducerPath]: authApi.reducer,
    [studentApi.reducerPath]: studentApi.reducer,
    [feeApi.reducerPath]: feeApi.reducer,
    [libraryApi.reducerPath]:libraryApi.reducer,
    [seatApi.reducerPath]:seatApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      studentApi.middleware,
      feeApi.middleware,
      libraryApi.middleware,
      seatApi.middleware
    ),
});
