import IconContainer from "../container/iconContainer";
import styles from "./chatMainSectionNavbar.module.scss";
// import Vercel from "@/public/vercel.svg";
import { ThreeDots } from "../svg/more";
import { AIRobot } from "../svg/robot";
import BaseTypography from "../typography/base.typography";

export default function ChatMainSectionNavbar() {
    return (
        <div className={styles.chat_main_section_navbar_container}>
            <div className={styles.chat_main_chat_sender}>
                <IconContainer>
                    <AIRobot width={40} height={40} fill="black" />
                </IconContainer>
                <div className={styles.chat_main_section_navbar_description}>
                    <BaseTypography
                        containerStyle={{
                            fontSize: "1.1rem",
                            fontWeight: 600,
                            color: "black",
                        }}
                    >
                        Sentilizer.AI
                    </BaseTypography>
                    <BaseTypography
                        containerStyle={{
                            fontSize: "0.9rem",
                            color: "green",
                        }}
                    >
                        {/* AI Powered Sentiment Analysis */}
                        Active Now
                    </BaseTypography>
                </div>
            </div>

            <IconContainer>
                <ThreeDots width={25} height={25} fill="black" />
            </IconContainer>
            {/* <BaseButton text="Sign In" type="Primary" /> */}
        </div>
        // <></>
    );
}
