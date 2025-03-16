import { PredictSentimentRequestProps } from "@/model/request/chat/predictSentiment.request";
import { apiSlice } from ".";
import { PredictSentimentResponseProps } from "@/model/response/chat/predictSentiment.response";

export const chatApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        predictSentiment: builder.mutation<PredictSentimentResponseProps, PredictSentimentRequestProps>({
            query: (body) => ({
                url: `sentilizer/predict`,
                method: "post",
                body: body
            }),
        }),
    }),
});

export const { usePredictSentimentMutation } = chatApi;
