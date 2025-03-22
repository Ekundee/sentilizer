import { HTMLAttributes } from 'react';

import styles from './baseChip.module.scss';

export type BaseChipProps = {
    children: React.ReactNode;
    active?: boolean;
} & HTMLAttributes<HTMLDivElement>;

export default function BaseChip(baseChipProps: BaseChipProps) {
    return (
        <div
            className={styles.base_chip_container}
            style={{
                backgroundColor: baseChipProps.active
                    ? "var(--color2)"
                    : "var(--color1)",
                color: baseChipProps.active ? "var(--white)" : "var(--black)",
            }}
            {...baseChipProps}
        >
            {baseChipProps?.children}
        </div>
    );
}
