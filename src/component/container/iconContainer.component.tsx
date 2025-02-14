import styles from "./iconContainer.module.scss"

export type IconContainerProps = {
    children?: React.ReactNode
}

export default function IconContainer (iconContainerProps: IconContainerProps) {
    return (
        <div className={styles.icon_container_div}>
            {iconContainerProps?.children}
        </div>
    )
}