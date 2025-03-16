export type PredictSentimentResponseProps = {
    results: Array<{
        text: string,
        sentiment: string
    }>
}