import ChatBubble from "@/component/card/chatBubble.component"
import styles from "./chatPage.module.scss"
import ChatTextbox from "@/component/textbox/chatTextbox.component"
import ChatMainSectionNavbar from "@/component/navbar/chatMainSectionNavbar.component"
import { useSelector } from "react-redux"
import { RootState } from "@/store"


export default function ChatPage () {
    const chatState = useSelector((state : RootState)=> state.chat)
    return (
        <div className={styles.chat_page_container}>
            <ChatMainSectionNavbar/>
            
            <div className={styles.chat_page_messages_container}>
                {
                    chatState?.chats && chatState?.chats?.map((chat) => (
                        <ChatBubble sender={chat?.sender} text={chat?.text}/>
                    ))
                }

                {/* {
                    JSON.stringify(chatState?.chats)
                } */}
                <ChatBubble sender={true} text="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsu"/>
                <ChatBubble sender={false} text="Test"/>
                <ChatBubble  sender={true} text="Test"/>
                <ChatBubble sender={false} text="Test"/>
            </div>
            <div className={styles.chat_page_footer_div}>
                <ChatTextbox/>
            </div>
        </div>
    )
}