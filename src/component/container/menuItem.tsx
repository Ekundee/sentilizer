import BaseTypography from "../typography/base.typography";
import IconContainer from "./iconContainer";
import styles from "./menuItem.module.scss";

export type MenuItemProps = {
    children: React.ReactNode;
    containerStyle?: React.CSSProperties;
    handleClick?: () => void;
    icon?: React.ReactNode;
};

export default function MenuItem(menuItemProps: MenuItemProps) {
    return (
        <div
            className={styles.menu_item_container}
            style={menuItemProps?.containerStyle}
            onClick={menuItemProps?.handleClick}
        >
            {menuItemProps.icon && (
                // menuItemProps.icon
                <IconContainer>{menuItemProps.icon}</IconContainer>
            )}
            <BaseTypography>{menuItemProps?.children}</BaseTypography>
        </div>
    );
}
