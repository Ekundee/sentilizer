import Vercel from "@@/file.svg";
import BaseTypography from "../typography/base.typography";
import MenuItem from "../container/menuItem.component";
import styles from "./chatSidebarNavbar.module.scss"
import IconContainer from "../container/iconContainer.component";


export default function ChatSideBarNavbar () {
    return (
        <div className={styles.chat_side_bar_navbar_container}>
            <IconContainer>
                <Vercel width={40} height={40} fill="white" />
            </IconContainer>

            <BaseTypography>
                Sentilizer
            </BaseTypography>
        </div>
    )
}