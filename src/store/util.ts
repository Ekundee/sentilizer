import { createSlice } from "@reduxjs/toolkit";

export type UtilInitialState = {
    drawer?: {
        isOpen?: boolean,
    }
}

export const utilState = createSlice({
    name: "util",

    initialState: {
        drawer: {
            isOpen: true,
        }
    } as UtilInitialState,

    reducers: {
        setState (state: UtilInitialState, action: {payload : UtilInitialState}){
            state.drawer = action.payload.drawer
        }
    }
})