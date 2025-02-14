import { apiSlice } from ".";

export const authApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        login: builder.query({
            query: (id) => `todos/${id}`,
        }),
    }),
});

export const { useLoginQuery } = authApi;