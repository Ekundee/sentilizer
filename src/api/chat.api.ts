import { apiSlice } from ".";

export const chatApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        getChatMessages: builder.mutation({
            query: (chatId) => ({
                url: `chats/${chatId}`,
                method: "post",
                body: 
            }),
        }),
    }),
});

export const { useGetChatMessagesQuery } = chatApi;
