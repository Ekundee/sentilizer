import { useFormik } from "formik";
import { BaseButton } from "../button/baseButton.component";
import BaseChip from "../chip/baseChip.component";
import styles from "./chatTextbox.module.scss";

export type ChatTextboxProps = {};

export default function ChatTextbox(chatTextboxProps: ChatTextboxProps) {
    const formik = useFormik({
        initialValues: {
            reviewInput: "string",
        },
        onSubmit: values =>
        {
            console.log(values);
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

            <div className={styles.chat_box_chip_container}>
                <BaseChip>Search</BaseChip>
                <BaseChip>Reason</BaseChip>
            </div>
        </div>
    );
}
