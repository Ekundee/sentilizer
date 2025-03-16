// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../api";
import { auth } from "./auth";
import { chat } from "./chat";
import { utilState } from "./util";

export const store = configureStore({
    reducer: {
        // Add the API slice reducer
        [apiSlice.reducerPath]: apiSlice.reducer,

        // Custom reducers
        auth: auth.reducer,
        util: utilState.reducer,
        chat: chat.reducer,
    },

    // Add middleware for caching, invalidation, and other RTK Query features
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
});

export type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
