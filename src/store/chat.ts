import { createSlice } from "@reduxjs/toolkit";

export type IChatState = { 
    token: string
}
export const chatState = createSlice({
    name: "chat",
    initialState: {
        token: ""
    } as IChatState,
    
    reducers: {
        setToken(state, action){
            state.token = action?.payload?.token
        }
    },
})