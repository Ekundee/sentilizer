import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: "https://ai.isaiahekundayo.com/" }),
    reducerPath: "api",
    endpoints: (builder) => ({}),
});

