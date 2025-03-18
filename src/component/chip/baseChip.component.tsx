import { HTMLAttributes } from "react"
import styles from "./baseChip.module.scss"


export type BaseChipProps = {
    children: React.ReactNode
} & HTMLAttributes<HTMLDivElement>

export default function BaseChip (baseChipProps: BaseChipProps) {
    return (
        <div className={styles.base_chip_container} {...baseChipProps}>
            {baseChipProps?.children}
        </div>
    )
}