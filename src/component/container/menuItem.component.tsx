import BaseTypography from "../typography/base.typography"
import styles from "./menuItem.module.scss"

export type MenuItemProps = {
    children: React.ReactNode
    containerStyle?: React.CSSProperties
    handleClick?: () => void
}

export default function MenuItem (menuItemProps: MenuItemProps) {
    return (
        <div className={styles.menu_item_container} style={menuItemProps?.containerStyle} onClick={menuItemProps?.handleClick}>   
            <BaseTypography>
                {menuItemProps?.children}
            </BaseTypography>
        </div>
    )
}