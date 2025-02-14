import BaseTypography from "../typography/base.typography";
import styles from "./chatBubble.module.scss"


export type ChatBubbleProps = {
    text: string
    sender: boolean
}

export default function ChatBubble (chatBubbleProps : ChatBubbleProps) {
    return (
        <div className={styles.chat_bubble_container} >
            {!chatBubbleProps?.sender && <div className={styles.chat_bubble_avatar}>U</div>}
            <div className={styles.message_div} style={{ justifyContent: chatBubbleProps?.sender ? "right": "left"}}>
                <BaseTypography containerStyle={{ width: "max-content", maxWidth: "80%", backgroundColor: "rgb(195, 195, 195)", padding: "10px", borderRadius: 5 }}>
                    {chatBubbleProps?.text}
                </BaseTypography>
            </div>
            {chatBubbleProps?.sender && <div className={styles.chat_bubble_avatar}>AI</div>}
        </div>
    )
}