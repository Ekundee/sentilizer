import ChatBubble from "@/component/card/chatBubble.component";
import styles from "./chatPage.module.scss";
import ChatTextbox from "@/component/textbox/chatTextbox.component";
import ChatMainSectionNavbar from "@/component/navbar/chatMainSectionNavbar.component";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function ChatPage() {
    const chatState = useSelector((state: RootState) => state.chat);

    return (
        <div className={styles.chat_page_container}>
            {/* <ChatMainSectionNavbar /> */}
            {chatState?.chats?.length > 0 && (
                <div className={styles.chat_page_messages_container}>
                    {chatState?.chats &&
                        chatState?.chats?.map((chat) => (
                            <ChatBubble
                                sender={chat?.sender}
                                text={chat?.text}
                            />
                        ))}
                </div>
            )}

            <div className={styles.chat_page_footer_div}>
                <ChatTextbox />
            </div>
        </div>
    );
}
