import MenuItem from "@/component/container/menuItem.component"
import styles from "./chat.module.scss"
import ChatSideBarNavbar from "@/component/navbar/chatSidebarNavbar.component"
import ChatPage from "@/component/content/chatLayout/chatPage.component"
import { useState } from "react"


export type ChatLayoutProps = {
    children: React.ReactNode
}

export default function ChatLayout (chatLayoutProps: ChatLayoutProps) {

    const menuItemConfig = [
        {
            title: "Chat",
            component: <ChatPage/>
        },  {
            title: "Movie",
            component: <ChatPage/>
        },  {
            title: "Recommendations",
            component: <ChatPage/>
        },
    ]

    const [activeMenu, setActiveMenu] = useState(0)

    return(
        <div className={styles.chat_layout_container}>
            <div className={styles.chat_layout_side_bar}>
                <ChatSideBarNavbar/>
                
                <div className={styles.chat_layout_menu}>
                    {
                        menuItemConfig.map((menuItem) => (
                            <MenuItem handleClick={()=> setActiveMenu(1)}>{menuItem?.title}</MenuItem>
                        ))
                    }
                </div>
            </div>

            <div className={styles.chat_layout_main}> { menuItemConfig[activeMenu]?.component } </div>
        </div>
    )
}