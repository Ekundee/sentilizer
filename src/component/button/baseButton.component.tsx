import BaseTypography from "../typography/base.typography";
import styles from "./baseButton.module.scss";


export type ButtonPropType = {
    text: string;
    type: "Primary" | "Secondary";
    handleClick?: () => void
};

export function BaseButton(buttonPropType: ButtonPropType) {
    return (
        <div
            className={styles.base_button_container}
            onClick={buttonPropType.handleClick}
        >
            <BaseTypography>
                {buttonPropType?.text}{" "}
            </BaseTypography>
        </div>
    );
}
