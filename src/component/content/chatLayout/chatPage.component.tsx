import ChatBubble from "@/component/card/chatBubble.component"
import styles from "./chatPage.module.scss"
import ChatTextbox from "@/component/textbox/chatTextbox.component"


export default function ChatPage () {
    return (
        <div className={styles.chat_page_container}>
            <div className={styles.chat_page_messages_container}>
                <ChatBubble sender={true} text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsu"/>
                <ChatBubble sender={false} text="Test"/>
                <ChatBubble  sender={true} text="Test"/>
                <ChatBubble sender={false} text="Test"/>
            </div>
            <div>
                <ChatTextbox/>
            </div>
        </div>
    )
}