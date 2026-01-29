import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const feeApi = createApi({
  reducerPath: "feeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Fee"],
  endpoints: (builder) => ({
    getFees: builder.query({
      query: () => "/fee",
      providesTags: ["Fee"],
    }),

    payFee: builder.mutation({
      query: (data) => ({
        url: "/fee/pay",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Fee"],
    }),
     getFeeDashboard: builder.query({
      query: ({ monthYear, status }) => ({
        url: "/fee/fees/dashboard",
        params: { monthYear, status },
      }),
      providesTags: ["Fee"],
    }),
  }),
});

export const { useGetFeesQuery, usePayFeeMutation,useGetFeeDashboardQuery  } = feeApi;
