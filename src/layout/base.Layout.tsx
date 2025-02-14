import styles from "./base.module.scss"

export type BaseLayoutProps = {
    children: React.ReactNode
}

export default function BaseLayout (baseLayoutProps: BaseLayoutProps) {
    return (
        <div className={styles.base_layout_container}>
            {baseLayoutProps?.children}
        </div>
    )
}