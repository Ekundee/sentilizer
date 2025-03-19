import { HTMLAttributes } from "react"
import styles from "./baseChip.module.scss"


export type BaseChipProps = {
    children: React.ReactNode
    active?: boolean
} & HTMLAttributes<HTMLDivElement>

export default function BaseChip (baseChipProps: BaseChipProps) {
    return (
        <div className={styles.base_chip_container} {...baseChipProps}
        style={{
            backgroundColor: baseChipProps.active ? "grey": "white",
            color: baseChipProps.active ? "white": "grey",
        }}
        >
            {baseChipProps?.children}
        </div>
    )
}