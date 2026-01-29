import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const seatApi = createApi({
  reducerPath: "seatApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Seat"],
  endpoints: (builder) => ({
    // Create Library
    createSeat: builder.mutation({
      query: (data) => ({
        url: "/seat/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Seat"],
    }),

    // Get Owner Library
    getSeat: builder.query({
      query: () => "/seat",
      providesTags: ["Seat"],
    }),

    // Update Library
    updateSeat: builder.mutation({
      query: ({ id, data }) => ({
        url: `/seat/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Seat"],
    }),
  }),
});

export const {
  useCreateSeatMutation,
  useGetSeatQuery,
  useUpdateSeatMutation,
} = seatApi;