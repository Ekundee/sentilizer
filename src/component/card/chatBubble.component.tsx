import BaseTypography from "../typography/base.typography";
import styles from "./chatBubble.module.scss"


export type ChatBubbleProps = {
    text: string
    sender: boolean
}

export default function ChatBubble (chatBubbleProps : ChatBubbleProps) {
    return (
        <div className={styles.chat_bubble_container} >
            {!chatBubbleProps?.sender && <div className={`${styles.chat_bubble_avatar} ${styles.ai_avatar}`}>AI</div>}
            <div className={styles.message_div} style={{ justifyContent: chatBubbleProps?.sender ? "right": "left"}}>
                <BaseTypography containerStyle={{maxWidth: "80%", backgroundColor: chatBubbleProps?.sender ? "var(--color2)" : "var(--color4)", color:"white", padding: "10px", borderRadius: 5 }}>
                    {chatBubbleProps?.text}
                </BaseTypography>
            </div>
            {chatBubbleProps?.sender && <div className={`${styles.chat_bubble_avatar} ${styles.sender_avatar}`}>U</div>}
        </div>
    )
}