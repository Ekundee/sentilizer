import { useFormik } from "formik";
import { BaseButton } from "../button/baseButton.component";
import BaseChip from "../chip/baseChip.component";
import styles from "./chatTextbox.module.scss";
import { usePredictSentimentMutation } from "@/api/chat.api";
import { PredictSentimentRequestProps } from "@/model/request/chat/predictSentiment.request";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { chat, IChatState } from "@/store/chat";

export type ChatTextboxProps = {};

export default function ChatTextbox(chatTextboxProps: ChatTextboxProps) {
    const [predictSentiment, {data : predictSentimentData }] = usePredictSentimentMutation()
    const chatState = useSelector((state : RootState)=> state.chat)
    
    const dispatch: any = useDispatch()

    const formik = useFormik({
        initialValues: {
            reviewInput: "",
        },
        onSubmit: async values =>
        {
            const newchat = [
                ...chatState.chats,
                { text: values?.reviewInput, sender: true }
            ]
            dispatch(chat.actions.setChats([...newchat]))

            const body : PredictSentimentRequestProps = {
                reviews: [{
                    text: values?.reviewInput
                }]
            }
            await predictSentiment(body)
            
            for (let result of predictSentimentData?.results || []){
                dispatch(chat.actions.setChats([
                    ...newchat,
                    { text: `This is a ${result?.sentiment} review`, sender: false }
                ]))
            }

            // formik.resetForm();
        },
    });

    return (
        <div className={styles.chat_box_container}>
            <div className={styles.send_chat_form}>
                <input
                    type="text"
                    name={"reviewInput"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik?.values?.reviewInput}
                    className={styles.chat_box_input}
                />
                <BaseButton handleClick={() => formik.handleSubmit()} text="Send" type="Primary"  />
            </div>

            {
                predictSentimentData && <div className={styles.chat_box_chip_container}>
                    <BaseChip>Search</BaseChip>
                    <BaseChip>Reason</BaseChip>
                </div>
            }
        </div>
    );
}
