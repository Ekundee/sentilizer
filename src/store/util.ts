import { createSlice } from "@reduxjs/toolkit";

export type UtilInitialState = {
    drawer?: {
        isOpen?: boolean;
    };
    pageLoader?: {
        chat_layout?: boolean;
    };
};

export const util = createSlice({
    name: "util",

    initialState: {
        drawer: {
            isOpen: true,
        },
        pageLoader: {
            chat_layout: false
        }
    } as UtilInitialState,

    reducers: {
        setState(
            state: UtilInitialState,
            action: { payload: UtilInitialState }
        ) {
            state.drawer = action.payload.drawer;
        },
        setPageLoader: (
            state: UtilInitialState,
            action: { payload: UtilInitialState["pageLoader"] }
        ) =>{
            state.pageLoader = {...state.pageLoader, ...action.payload};
        },
    },
});
