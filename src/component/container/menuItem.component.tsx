import BaseTypography from "../typography/base.typography";
import IconContainer from "./iconContainer.component";
import styles from "./menuItem.module.scss";

export type MenuItemProps = {
    children: React.ReactNode;
    containerStyle?: React.CSSProperties;
    handleClick?: () => void;
    icon?: any;
};

export default function MenuItem(menuItemProps: MenuItemProps) {
    return (
        <div className={styles.menu_item_container} style={menuItemProps?.containerStyle} onClick={menuItemProps?.handleClick}>
            {menuItemProps.icon && (
                <IconContainer>
                    <menuItemProps.icon width={25} height={25} />
                </IconContainer>
            )}
            <BaseTypography>{menuItemProps?.children}</BaseTypography>
        </div>
    );
}
