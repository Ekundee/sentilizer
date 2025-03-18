import { PredictSentimentRequestProps } from "@/model/request/chat/predictSentiment.request";
import { apiSlice } from ".";
import { PredictSentimentResponseProps } from "@/model/response/chat/predictSentiment.response";
import { PredictSentimentWithAgeAndGenderRequestProps } from "@/model/request/chat/predictSentimentWithAgeAndGender.request";
import { PredictSentimentWithAgeRequestProps } from "@/model/request/chat/predictSentimentWithAge.request";

export const chatApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        predictSentiment: builder.mutation<PredictSentimentResponseProps, PredictSentimentRequestProps>({
            query: (body) => ({
                url: `sentilizer/predict`,
                method: "post",
                body: body
            }),
        }),
        predictSentimentWithAge: builder.mutation<PredictSentimentResponseProps, PredictSentimentWithAgeRequestProps>({
            query: (body) => ({
                url: `sentilizer/predictSentimentAge`,
                method: "post",
                body: body
            }),
        }),
        predictSentimentWithAgeNGender: builder.mutation<PredictSentimentResponseProps, PredictSentimentWithAgeAndGenderRequestProps>({
            query: (body) => ({
                url: `sentilizer/predictSentimentAgeGender`,
                method: "post",
                body: body
            }),
        }),
    }),
});

export const { usePredictSentimentMutation, usePredictSentimentWithAgeMutation, usePredictSentimentWithAgeNGenderMutation } = chatApi;
