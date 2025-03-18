import MenuItem from "@/component/container/menuItem.component";
import ChatPage from "@/component/content/chatLayout/chatPage.component";
import ChatSideBarNavbar from "@/component/navbar/chatSidebarNavbar.component";
import Chat from "@@/chat.svg";
import Movie from "@@/movie.svg";
import { useState } from "react";
import styles from "./chat.module.scss";

export type ChatLayoutProps = {
    children: React.ReactNode;
};

export default function ChatLayout(chatLayoutProps: ChatLayoutProps) {
    const menuItemConfig = [
        {
            title: "Chat",
            component: <ChatPage />,
            icon: Chat,
        },
        {
            title: "Movies",
            component: <>hi</>,
            icon: Movie,
        },
        {
            title: "Recommendations",
            component: <ChatPage />,
            icon: Chat,
        },
    ];

    const [activeMenu, setActiveMenu] = useState(0);

    return (
        <div className={styles.chat_layout_container}>
            <div className={styles.chat_layout_side_bar}>
                <ChatSideBarNavbar />

                <div className={styles.chat_layout_menu}>
                    {menuItemConfig.map((menuItem, index) => (
                        <MenuItem
                            icon={menuItem?.icon}
                            containerStyle={{
                                backgroundColor: activeMenu === index ? "#2a2b32" : "#e0e0e0",
                                color: activeMenu === index ? "white" : "black",
                                fontWeight: activeMenu === index ? 600 : 400,
                            }}
                            handleClick={() => setActiveMenu(index)}
                        >
                            {menuItem?.title}
                        </MenuItem>
                    ))}
                </div>
            </div>
            
            
            <div className={styles.chat_layout_main}> {menuItemConfig[activeMenu]?.component} </div>
        </div>
    );
}
