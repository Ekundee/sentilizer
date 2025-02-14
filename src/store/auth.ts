import { createSlice } from "@reduxjs/toolkit";

export type IAuthState = { 
    token: string
}
export const authState = createSlice({
    name: "auth",
    initialState: {
        token: ""
    } as IAuthState,
    
    reducers: {
        setToken(state, action){
            state.token = action?.payload?.token
        }
    },
})