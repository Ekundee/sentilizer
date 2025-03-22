import {
    usePredictSentimentMutation,
    usePredictSentimentWithAgeMutation,
    usePredictSentimentWithAgeNGenderMutation,
} from '@/api/chat.api';
import { PredictSentimentRequestProps } from '@/model/request/chat/predictSentiment.request';
import { PredictSentimentWithAgeRequestProps } from '@/model/request/chat/predictSentimentWithAge.request';
import { PredictSentimentWithAgeAndGenderRequestProps } from '@/model/request/chat/predictSentimentWithAgeAndGender.request';
import { PredictSentimentResponseProps } from '@/model/response/chat/predictSentiment.response';
import { chat, IChatState } from '@/store/chat';
import { util } from '@/store/util';
import { FileUtil } from '@/util/fileUtil';
import { StringUtil } from '@/util/stringUtil';
import { useFormik } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import * as XLSX from 'xlsx';

import BaseChip from '../chip/baseChip';
import IconContainer from '../container/iconContainer';
import { CloseIcon } from '../svg/close';
import { AttachmentIcon } from '../svg/plus';
import { RightArrowIcon } from '../svg/rightArrow';
import styles from './chatTextbox.module.scss';

// export type ChatTextboxProps = {};

export type chatTextBoxFormProps = {
    reviewInput: "";
    ageInput: "";
    genderInput: "";
};

export function handlePredictApiResponse(data: PredictSentimentResponseProps) {
    const newBotMessages = {
        text: `This is a ${
            (data as PredictSentimentResponseProps).results[0].sentiment
        } review`,
        sender: false,
    };
    return newBotMessages;
}

export default function ChatTextbox() {
    const [predictSentiment] = usePredictSentimentMutation();
    const [predictSentimentWithAge] = usePredictSentimentWithAgeMutation();
    const [predictSentimentWithAgeNGender] =
        usePredictSentimentWithAgeNGenderMutation();
    const [jsonDataTitleMapState, setJsonDataTitleMapState] = useState<
        Record<string, number>
    >({});
    const [jsonDataState, setJsonDataState] = useState<[[]]>([[]]);

    const dispatch = useDispatch();

    const formik = useFormik({
        initialValues: {
            reviewInput: "",
            ageInput: "",
            genderInput: "",
        },
        onSubmit: (values) => {
            if (fileNameState) {
                dispatch(
                    chat.actions.setChats((prevChats: IChatState["chats"]) => [
                        ...prevChats,
                        {
                            text: `Analysing Movie Reviews in ${fileNameState}.`,
                            sender: true,
                        },
                    ])
                );
                dispatch(util.actions.setPageLoader({ chat_layout: true }));

                const reviewData: Array<string> = [];
                const ageData: Array<number> = [];
                const genderData: Array<string> = [];

                for (const i in jsonDataState) {
                    if (parseInt(i) != 0) {
                        reviewData.push(
                            jsonDataState[i][
                                jsonDataTitleMapState[reviewColumnName]
                            ]
                        );
                        ageData.push(
                            jsonDataState[i][
                                jsonDataTitleMapState[ageColumnName]
                            ]
                        );
                        genderData.push(
                            jsonDataState[i][
                                jsonDataTitleMapState[genderColumnName]
                            ]
                        );
                    }
                }
                let newData: Array<Array<string | number>> = [[], [], [], []];
                const promises: Promise<void>[] = [];

                for (let i = 0; i < reviewData.length; i++) {
                    const review = reviewData[i];
                    const age = ageData[i] ?? null;
                    const gender = genderData[i] ?? null;

                    try {
                        if (review && !age && !gender) {
                            const body: PredictSentimentRequestProps = {
                                reviews: [{ text: review }],
                            };
                            const promise = predictSentiment(body).then(
                                ({ data }) => {
                                    newData = data
                                        ? [
                                              [...newData[0], review],
                                              [
                                                  ...newData[1],
                                                  data.results[0].sentiment,
                                              ],
                                          ]
                                        : newData;
                                }
                            );
                            promises.push(promise);
                        } else if (review && age && !gender) {
                            const body: PredictSentimentWithAgeRequestProps = {
                                reviews: [
                                    {
                                        text: review,
                                        age: Number(age),
                                    },
                                ],
                            };
                            const promise = predictSentimentWithAge(body).then(
                                ({ data }) => {
                                    newData = data
                                        ? [
                                              [...newData[0], review],
                                              [...newData[1], age],
                                              [
                                                  ...newData[2],
                                                  data.results[0].sentiment,
                                              ],
                                          ]
                                        : newData;
                                }
                            );

                            promises.push(promise);
                        } else if (review && age && gender) {
                            const body: PredictSentimentWithAgeAndGenderRequestProps =
                                {
                                    reviews: [
                                        {
                                            text: review,
                                            age: Number(age),
                                            gender: gender,
                                        },
                                    ],
                                };
                            const promise = predictSentimentWithAgeNGender(
                                body
                            ).then(({ data }) => {
                                newData = data
                                    ? [
                                          [...newData[0], review],
                                          [...newData[1], age],
                                          [...newData[2], gender],
                                          [
                                              ...newData[3],
                                              data.results[0].sentiment,
                                          ],
                                      ]
                                    : newData;
                            });

                            promises.push(promise);
                        }
                    } catch (error) {
                        console.error(`Error processing index ${i}:`, error);
                    }
                }
                // Wait for all async calls to complete before dispatching
                Promise.all(promises).then(() => {
                    dispatch(
                        chat.actions.setChats(
                            (prevChats: IChatState["chats"]) => [
                                ...prevChats,
                                {
                                    text: `Successfully analysed Movie Reviews in ${fileNameState}. Check your downloads`,
                                    sender: false,
                                },
                            ]
                        )
                    );
                    dispatch(
                        util.actions.setPageLoader({ chat_layout: false })
                    );

                    // Transpose function
                    const transpose = (matrix: Array<Array<string | number>>) =>
                        matrix[0].map((_, colIndex) =>
                            matrix.map((row) => row[colIndex])
                        );

                    // Transpose the data
                    if (newData.length == 2) {
                        newData = [
                            ["Review", ...newData[0]],
                            ["Prediction", ...newData[1]],
                        ];
                    } else if (newData.length == 3) {
                        newData = [
                            ["Review", ...newData[0]],
                            ["Age", ...newData[1]],
                            ["Prediction", ...newData[2]],
                        ];
                    } else if (newData.length == 4) {
                        newData = [
                            ["Review", ...newData[0]],
                            ["Age", ...newData[1]],
                            ["Gender", ...newData[2]],
                            ["Prediction", ...newData[3]],
                        ];
                    }
                    const transposeNewData = transpose(newData);
                    FileUtil.downloadExcel(
                        transposeNewData,
                        `analysed_${fileNameState}`
                    );
                    // setFileNameState("")
                });
            } else {
                const promises: Promise<void>[] = [];

                // Get the current chats from Redux store
                const newUserMessage = {
                    text: values?.reviewInput,
                    sender: true,
                };
                dispatch(
                    chat.actions.setChats((prevChats: IChatState["chats"]) => [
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
                    const promise = predictSentimentWithAgeNGender(body).then(
                        ({ data }) => {
                            if (data) {
                                dispatch(
                                    chat.actions.setChats(
                                        (prevChats: IChatState["chats"]) => [
                                            ...prevChats,
                                            handlePredictApiResponse(data),
                                        ]
                                    )
                                );
                            }
                        }
                    );
                    promises.push(promise);
                } else if (!StringUtil.isStringNullOrEmpty(values?.ageInput)) {
                    const body: PredictSentimentWithAgeRequestProps = {
                        reviews: [
                            {
                                text: values?.reviewInput,
                                age: parseInt(values?.ageInput),
                            },
                        ],
                    };
                    const promise = predictSentimentWithAge(body).then(
                        ({ data }) => {
                            if (data) {
                                dispatch(
                                    chat.actions.setChats(
                                        (prevChats: IChatState["chats"]) => [
                                            ...prevChats,
                                            handlePredictApiResponse(data),
                                        ]
                                    )
                                );
                            }
                        }
                    );
                    promises.push(promise);
                } else {
                    const body: PredictSentimentRequestProps = {
                        reviews: [
                            {
                                text: values?.reviewInput,
                            },
                        ],
                    };
                    const promise = predictSentiment(body).then(({ data }) => {
                        if (data) {
                            dispatch(
                                chat.actions.setChats(
                                    (prevChats: IChatState["chats"]) => [
                                        ...prevChats,
                                        handlePredictApiResponse(data),
                                    ]
                                )
                            );
                        }
                    });
                    promises.push(promise);
                }
                formik.resetForm();
            }
        },
    });

    const [fileNameState, setFileNameState] = useState("");

    const handleFileUpload = (event: any) => {
        const file = event.target.files[0];

        if (file) {
            const reader = new FileReader();
            setFileNameState(file.name);

            reader.onload = (e: any) => {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: "array" });

                // Get first sheet name
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];

                // Convert sheet to JSON to extract headers
                const jsonData: any = XLSX.utils.sheet_to_json(sheet, {
                    header: 1,
                });

                setJsonDataState(jsonData);

                setReviewColumnState([]);
                setAgeColumnState(["N/A"]);
                setGenderColumnState(["N/A"]);
                if (jsonData.length > 0) {
                    for (const i in jsonData[1]) {
                        setJsonDataTitleMapState((prevValue) => {
                            return { ...prevValue, [jsonData[0][i]]: i };
                        });

                        // Check if the value matches a likely review text (longer text with words)
                        if (typeof jsonData[1][i] === "number") {
                            setAgeColumnName((prevValue) => {
                                if (StringUtil.isStringNullOrEmpty(prevValue))
                                    return jsonData[0][i];
                                else return prevValue;
                            });
                            setAgeColumnState((prevValue) => [
                                ...prevValue,
                                jsonData[0][i],
                            ]);
                        }
                        // Check if the value matches a gender column (e.g., 'Male', 'Female', or other common identifiers)
                        else if (
                            typeof jsonData[1][i] === "string" &&
                            /^(male|female|other)$/i.test(jsonData[1][i])
                        ) {
                            setGenderColumnName((prevValue) => {
                                if (StringUtil.isStringNullOrEmpty(prevValue))
                                    return jsonData[0][i];
                                else return prevValue;
                            });
                            setGenderColumnState((prevValue) => [
                                ...prevValue,
                                jsonData[0][i],
                            ]);
                        }
                        // Check if the value matches an age column (numerical values, likely between 18-120)
                        else if (typeof jsonData[1][i] === "string") {
                            setReviewColumnName((prevValue) => {
                                if (StringUtil.isStringNullOrEmpty(prevValue))
                                    return jsonData[0][i];
                                else return prevValue;
                            });
                            setReviewColumnState((prevValue) => [
                                ...prevValue,
                                jsonData[0][i],
                            ]);
                        } else {
                            alert(jsonData[0][i]);
                        }
                    }
                }
            };

            reader.readAsArrayBuffer(file);
        }
    };

    const handleRemoveFile = () => {
        setFileNameState("");
        setReviewColumnState([]);
        setAgeColumnState(["N/A"]);
        setGenderColumnState(["N/A"]);
    };

    const [reviewColumnState, setReviewColumnState] = useState<Array<string>>(
        []
    );
    const [ageColumnState, setAgeColumnState] = useState<Array<string>>([
        "N/A",
    ]);
    const [genderColumnState, setGenderColumnState] = useState<Array<string>>([
        "N/A",
    ]);
    const [isAgePresent, setIsAgePresent] = useState(false);
    const [isGenderPresent, setIsGenderPresent] = useState(false);

    const [ageColumnName, setAgeColumnName] = useState("");
    const [reviewColumnName, setReviewColumnName] = useState("");
    const [genderColumnName, setGenderColumnName] = useState("");

    return (
        <div className={styles.chat_box_container}>
            <div className={styles.send_chat_form}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <label htmlFor={"fileUpload"}>
                        <IconContainer>
                            <AttachmentIcon
                                color="#373737"
                                width={20}
                                height={20}
                            />
                            <input
                                style={{ display: "none" }}
                                id="fileUpload"
                                type="file"
                                accept=".xlsx, .xls, .csv"
                                onInput={handleFileUpload}
                            />
                        </IconContainer>
                    </label>

                    {StringUtil.isStringNullOrEmpty(fileNameState) ? (
                        <div className={styles.normal_chat_text_box_div}>
                            <input
                                type="text"
                                name={"reviewInput"}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik?.values?.reviewInput}
                                className={styles.text_box_input}
                                placeholder={"Write a review here..."}
                            />
                            {isAgePresent && (
                                <input
                                    type="text"
                                    name={"ageInput"}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik?.values?.ageInput}
                                    className={styles.text_box_input}
                                    placeholder={"Age"}
                                    style={{
                                        maxWidth: 50,
                                        borderRadius: 15,
                                        backgroundColor: "var(--color1)",
                                    }}
                                />
                            )}
                            {isGenderPresent && (
                                <select
                                    className={styles.text_box_input}
                                    value={formik?.values?.genderInput}
                                    name={"genderInput"}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    style={{
                                        maxWidth: 100,
                                        borderRadius: 15,
                                        backgroundColor: "var(--color1)",
                                    }}
                                >
                                    <option>Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                            )}
                        </div>
                    ) : (
                        <div className={styles.file_chat_text_box_div}>
                            <div className={styles.file_name_div}>
                                {fileNameState}
                                <CloseIcon
                                    width={20}
                                    height={20}
                                    color="gray"
                                    onClick={handleRemoveFile}
                                />
                            </div>
                        </div>
                    )}

                    <IconContainer
                        style={{
                            backgroundColor: "black",
                            padding: 5,
                            backgroundImage:
                                "linear-gradient(120deg, var(--color2),var(--color2), var(--color3));",
                        }}
                        onClick={() => formik.handleSubmit()}
                    >
                        <RightArrowIcon width={20} height={20} color="white" />
                    </IconContainer>

                    {/* <BaseButton
                        handleClick={() => formik.handleSubmit()}
                        text="Send"
                        type="Primary"
                    /> */}
                </div>
                {StringUtil.isStringNullOrEmpty(fileNameState) ? (
                    <div className={styles.chat_options_div}>
                        <div className={styles.chat_box_chip_container}>
                            <BaseChip
                                active={isAgePresent}
                                onClick={() => {
                                    setIsAgePresent((prevValue: boolean) => {
                                        if (
                                            !prevValue == false &&
                                            isGenderPresent == true
                                        ) {
                                            setIsGenderPresent(false);
                                        }
                                        return !prevValue;
                                    });
                                }}
                            >
                                Age
                            </BaseChip>
                            <BaseChip
                                active={isGenderPresent}
                                onClick={() => {
                                    setIsGenderPresent((prevValue: boolean) => {
                                        setIsAgePresent(!prevValue);
                                        return !prevValue;
                                    });
                                }}
                            >
                                Gender
                            </BaseChip>
                        </div>
                    </div>
                ) : (
                    <div className={styles.options_div}>
                        {reviewColumnState && (
                            <div className={styles.column_option_div}>
                                <label className={styles.column_option_name}>
                                    Review Column:
                                </label>
                                <div className={styles.file_column_options_div}>
                                    {reviewColumnState.map(
                                        (reviewColumn, index) => (
                                            <BaseChip
                                                key={index}
                                                active={
                                                    !StringUtil.isStringNullOrEmpty(
                                                        reviewColumnName
                                                    )
                                                        ? reviewColumn ==
                                                          reviewColumnName
                                                        : index == 0
                                                }
                                                onClick={() =>
                                                    setReviewColumnName(
                                                        reviewColumn
                                                    )
                                                }
                                            >
                                                {reviewColumn}
                                            </BaseChip>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                        {ageColumnState && (
                            <div className={styles.column_option_div}>
                                <label className={styles.column_option_name}>
                                    Age Column:
                                </label>
                                <div className={styles.file_column_options_div}>
                                    {ageColumnState.map((ageColumn, index) => (
                                        <BaseChip
                                            key={index}
                                            active={
                                                !StringUtil.isStringNullOrEmpty(
                                                    ageColumnName
                                                )
                                                    ? ageColumn == ageColumnName
                                                    : index == 0
                                            }
                                            onClick={() =>
                                                setAgeColumnName(ageColumn)
                                            }
                                        >
                                            {ageColumn}
                                        </BaseChip>
                                    ))}
                                </div>
                            </div>
                        )}

                        {genderColumnState && (
                            <div className={styles.column_option_div}>
                                <label className={styles.column_option_name}>
                                    Gender Column:
                                </label>
                                <div className={styles.file_column_options_div}>
                                    {genderColumnState.map(
                                        (genderColumn, index) => (
                                            <BaseChip
                                                key={index}
                                                active={
                                                    !StringUtil.isStringNullOrEmpty(
                                                        genderColumnName
                                                    )
                                                        ? genderColumn ==
                                                          genderColumnName
                                                        : index == 0
                                                }
                                                onClick={() =>
                                                    setGenderColumnName(
                                                        genderColumn
                                                    )
                                                }
                                            >
                                                {genderColumn}
                                            </BaseChip>
                                        )
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
