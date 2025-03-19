import MenuItem from "@/component/container/menuItem";
import ChatPage from "@/component/content/chatLayout/chatPage";
import ChatSideBarNavbar from "@/component/navbar/chatSidebarNavbar";
import Chat from "@@/chat.svg";
import Movie from "@@/movie.svg";
import { useState } from "react";
import styles from "./chat.module.scss";
import { ChatIcon } from "@/component/svg/chat";
import { MovieIcon } from "@/component/svg/movie";
import { SuggestionIcon } from "@/component/svg/suggestion";

export type ChatLayoutProps = {
    children: React.ReactNode;
};

export default function ChatLayout(chatLayoutProps: ChatLayoutProps) {
    const [activeMenu, setActiveMenu] = useState(0);

    const menuItemConfig = [
        {
            title: "Chat",
            component: <ChatPage />,
            icon: <ChatIcon width={30} height={30} />,
        },
        {
            title: "Movies",
            component: <>hi</>,
            icon: <MovieIcon width={30} height={30} />,
        },
        {
            title: "Recommendations",
            component: <ChatPage />,
            icon: <SuggestionIcon width={30} height={30} />,
        },
    ];


    return (
        <div className={styles.chat_layout_container}>
            <div className={styles.chat_layout_side_bar}>
                <ChatSideBarNavbar />
                <div className={styles.chat_layout_menu}>
                    {menuItemConfig.map((menuItem, index) => (
                        <MenuItem
                            icon={menuItem?.icon}
                            containerStyle={{
                                backgroundColor:
                                    activeMenu === index
                                        ? "white"
                                        : "#EFEFEF",
                                // color: activeMenu === index ? "white" : "black",
                                fontWeight: activeMenu === index ? 600 : 400,
                            }}
                            handleClick={() => setActiveMenu(index)}
                        >
                            {menuItem?.title}
                        </MenuItem>
                    ))}
                </div>
            </div>

            <div className={styles.chat_layout_main}>
                {" "}
                {menuItemConfig[activeMenu]?.component}{" "}
            </div>
        </div>
    );
}
