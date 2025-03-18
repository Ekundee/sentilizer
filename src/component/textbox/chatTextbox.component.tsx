import { useFormik } from "formik";
import { BaseButton } from "../button/baseButton.component";
import BaseChip from "../chip/baseChip.component";
import styles from "./chatTextbox.module.scss";
import {
    usePredictSentimentMutation,
    usePredictSentimentWithAgeMutation,
    usePredictSentimentWithAgeNGenderMutation,
} from "@/api/chat.api";
import { PredictSentimentRequestProps } from "@/model/request/chat/predictSentiment.request";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store";
import { chat, IChatState } from "@/store/chat";
import { useEffect, useState } from "react";
import { AttachmentIcon } from "../svg/plus";
import IconContainer from "../container/iconContainer.component";
import { StringUtil } from "@/util/stringUtil";
import { PredictSentimentWithAgeRequestProps } from "@/model/request/chat/predictSentimentWithAge.request";
import { PredictSentimentWithAgeAndGenderRequestProps } from "@/model/request/chat/predictSentimentWithAgeAndGender.request";

export type ChatTextboxProps = {};

export default function ChatTextbox(chatTextboxProps: ChatTextboxProps) {
    const [predictSentiment, { data: predictSentimentData }] =
        usePredictSentimentMutation();
    const [predictSentimentWithAge, { data: predictSentimentWithAgeData }] =
        usePredictSentimentWithAgeMutation();
    const [
        predictSentimentWithAgeNGender,
        { data: predictSentimentWithAgeNGenderData },
    ] = usePredictSentimentWithAgeNGenderMutation();
    const chatState = useSelector((state: RootState) => state.chat);

    const dispatch: any = useDispatch();

    const formik = useFormik({
        initialValues: {
            reviewInput: "",
            ageInput: "",
            genderInput: "",
        },
        onSubmit: async (values) => {
            const newUserMessage = { text: values?.reviewInput, sender: true };
            dispatch(
                chat.actions.setChats((prevChats: any = []) => [
                    ...prevChats,
                    newUserMessage,
                ])
            );
            if (!StringUtil.isStringNullOrEmpty(values?.genderInput)) {
                const body: PredictSentimentWithAgeAndGenderRequestProps = {
                    reviews: [
                        {
                            text: values?.reviewInput,
                            age: parseInt(values?.ageInput),
                            gender: values?.genderInput,
                        },
                    ],
                };
                predictSentimentWithAgeNGender(body);
            } else if (!StringUtil.isStringNullOrEmpty(values?.ageInput)) {
                const body: PredictSentimentWithAgeRequestProps = {
                    reviews: [
                        {
                            text: values?.reviewInput,
                            age: parseInt(values?.ageInput),
                        },
                    ],
                };
                predictSentimentWithAge(body);
            } else {
                const body: PredictSentimentRequestProps = {
                    reviews: [
                        {
                            text: values?.reviewInput,
                        },
                    ],
                };
                predictSentiment(body);
            }
            formik.resetForm();
        },
    });

    useEffect(() => {
        if (predictSentimentData?.results?.length) {
            const newBotMessages = predictSentimentData.results.map(
                (result) => ({
                    text: `This is a ${result?.sentiment} review`,
                    sender: false,
                })
            );
            dispatch(
                chat.actions.setChats((prevChats: any) => [
                    ...prevChats,
                    ...newBotMessages,
                ])
            );
        }
    }, [predictSentimentData]);
    useEffect(() => {
        if (predictSentimentWithAgeData?.results?.length) {
            const newBotMessages = predictSentimentWithAgeData.results.map(
                (result) => ({
                    text: `This is a ${result?.sentiment} review`,
                    sender: false,
                })
            );

            dispatch(
                chat.actions.setChats((prevChats: any) => [
                    ...prevChats,
                    ...newBotMessages,
                ])
            );
        }
    }, [predictSentimentWithAgeData]);
    useEffect(() => {
        if (predictSentimentWithAgeNGenderData?.results?.length) {
            const newBotMessages =
                predictSentimentWithAgeNGenderData.results.map((result) => ({
                    text: `This is a ${result?.sentiment} review`,
                    sender: false,
                }));
            dispatch(
                chat.actions.setChats((prevChats: any) => [
                    ...prevChats,
                    ...newBotMessages,
                ])
            );
        }
    }, [predictSentimentWithAgeNGenderData]);

    const [isAgePresent, setIsAgePresent] = useState(false);
    const [isGenderPresent, setIsGenderPresent] = useState(false);
    return (
        <div className={styles.chat_box_container}>
            <input
                type="text"
                name={"reviewInput"}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik?.values?.reviewInput}
                className={styles.chat_box_input}
                placeholder={"Write a review here..."}
            />
            {isAgePresent && (
                <input
                    type="text"
                    name={"ageInput"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik?.values?.ageInput}
                    className={styles.chat_box_input}
                    placeholder={"Enter reviewer's age"}
                />
            )}

            {isGenderPresent && (
                <select
                    className={styles.chat_box_input}
                    value={formik?.values?.genderInput}
                    name={"genderInput"}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                >
                    <option>Choose reviewer's gender</option>
                    <option>Male</option>
                    <option>Female</option>
                </select>
            )}

            <div className={styles.send_chat_form}>
                <div className={styles.chat_options_div}>
                    <IconContainer>
                        <AttachmentIcon
                            color="#373737"
                            width={20}
                            height={20}
                        />
                    </IconContainer>

                    <div className={styles.chat_box_chip_container}>
                        <BaseChip
                            onClick={() => setIsAgePresent(!isAgePresent)}
                        >
                            Age
                        </BaseChip>
                        <BaseChip
                            onClick={() => setIsGenderPresent(!isGenderPresent)}
                        >
                            Gender
                        </BaseChip>
                    </div>
                </div>

                <BaseButton
                    handleClick={() => formik.handleSubmit()}
                    text="Send"
                    type="Primary"
                />
            </div>
        </div>
    );
}
