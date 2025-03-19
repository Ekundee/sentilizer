import Vercel from "@@/file.svg";
import BaseTypography from "../typography/base.typography";
import MenuItem from "../container/menuItem";
import styles from "./chatSidebarNavbar.module.scss";

export default function ChatSideBarNavbar() {
    return (
        <div className={styles.chat_side_bar_container}>
            <Vercel width={40} height={40} fill="white" />;
            <BaseTypography>Sentilizer</BaseTypography>
        </div>
    );
}
