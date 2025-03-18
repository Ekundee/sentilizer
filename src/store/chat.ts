import { createSlice } from "@reduxjs/toolkit";

export type IChatState = { 
    chats: Array<{
        text: string,
        sender: boolean
    }>
}
export const chat = createSlice({
    name: "chat",
    initialState: {
        chats: []
    } as IChatState,
    
    reducers: {
        // setChats(state, action){
        //     console.log(action);
        //     state.chats = action?.payload
        // }
        setChats: (state, action) => {
            state.chats = typeof action.payload === "function" ? action.payload(state.chats) : action.payload;
        }        
    },
})