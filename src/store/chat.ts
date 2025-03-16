import { createSlice } from "@reduxjs/toolkit";

export type IChatState = { 
    chats: Array<{
        text: string,
        sender: true
    }>
}
export const chat = createSlice({
    name: "chat",
    initialState: {
        chats: []
    } as IChatState,
    
    reducers: {
        setChats(state, action){
            state.chats = action?.payload
        }
    },
})