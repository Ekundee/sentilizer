import MenuItem from "@/component/container/menuItem";
import ChatPage from "@/component/content/chatLayout/chatPage";
import ChatSideBarNavbar from "@/component/navbar/chatSidebarNavbar";
import { useState } from "react";
import styles from "./chat.module.scss";
import { ChatIcon } from "@/component/svg/chat";
import { MovieIcon } from "@/component/svg/movie";
import { SuggestionIcon } from "@/component/svg/suggestion";
import { SettingsIcon } from "@/component/svg/settings";
import { RingLoader, ScaleLoader } from "react-spinners";
import { util } from "@/store/util";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import ComingSoonContainer from "@/component/container/comingSoonContainer";

export type ChatLayoutProps = {
    children: React.ReactNode;
};

export default function ChatLayout(chatLayoutProps: ChatLayoutProps) {
    const [activeMenu, setActiveMenu] = useState(0);

    const utilState = useSelector((state : RootState) => state.util);
    const menuItemConfig = [
        {
            title: "Chat",
            component: <ChatPage />,
            icon: <ChatIcon width={30} height={30} />,
        },
        {
            title: "Movies",
            component: <ComingSoonContainer/>,
            icon: <MovieIcon width={30} height={30} />,
        },
        {
            title: "Recommendations",
            component: <ComingSoonContainer/>,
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
                                    activeMenu === index ? "white" : "#EFEFEF",
                                // color: activeMenu === index ? "white" : "black",
                                fontWeight: activeMenu === index ? 600 : 400,
                            }}
                            handleClick={() => setActiveMenu(index)}
                        >
                            {menuItem?.title}
                        </MenuItem>
                    ))}
                </div>
                <MenuItem
                    icon={<SettingsIcon width={30} height={30} />}
                    containerStyle={{
                        backgroundColor:
                            activeMenu === -1 ? "white" : "#EFEFEF",
                        fontWeight: activeMenu === -1 ? 600 : 400,
                        position: "relative",
                        bottom: 0,
                    }}
                    handleClick={() => setActiveMenu(-1)}
                >
                    Settings
                </MenuItem>
            </div>
            <div className={styles.chat_layout_divider}></div>

            <div className={styles.chat_layout_main}>
                {" "}
                {menuItemConfig[activeMenu]?.component}{" "}
                {
                    activeMenu == -1 && <ComingSoonContainer/>
                }
            </div>

            <div className={styles.chat_layout_loader_page} style={{
                display: utilState?.pageLoader?.chat_layout ? "flex" : "none"
            }}>
                <ScaleLoader height={50} width={10} color="var(--color2)" />
            </div>
        </div>
    );
}
