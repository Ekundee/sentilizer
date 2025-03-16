export type PredictSentimentWithAgeAndGenderRequestProps = {
    reviews: Array<{
        text: string
        age: number
        gender: string
    }>
}