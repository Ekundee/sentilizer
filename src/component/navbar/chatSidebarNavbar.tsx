import { LogoIcon } from '../svg/logo';
import BaseTypography from '../typography/base.typography';
import styles from './chatSidebarNavbar.module.scss';

export default function ChatSideBarNavbar() {
    return (
        <div className={styles.chat_side_bar_navbar_container}>
            {/* <Vercel width={40} height={40} fill="black" /> */}
            <LogoIcon color="black" width={50} height={50} />

            <BaseTypography
                containerStyle={{
                    fontWeight: 600,
                    fontSize: "1.3rem",
                }}
            >
                Sentilizer
            </BaseTypography>
        </div>
    );
}
