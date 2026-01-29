import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const libraryApi = createApi({
  reducerPath: "libraryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000/api",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) headers.set("authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Library"],
  endpoints: (builder) => ({
    // Create Library
    createLibrary: builder.mutation({
      query: (data) => ({
        url: "/library/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Library"],
    }),

    // Get Owner Library
    getLibrary: builder.query({
      query: () => "/library",
      providesTags: ["Library"],
    }),

    // Update Library
    updateLibrary: builder.mutation({
      query: ({ id, data }) => ({
        url: `/library/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Library"],
    }),
  }),
});


export const { useCreateLibraryMutation, useGetLibraryQuery, useUpdateLibraryMutation } = libraryApi;