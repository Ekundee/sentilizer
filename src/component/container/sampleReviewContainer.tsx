import { HTMLAttributes, ReactNode } from "react";
import styles from "./sampleReviewContainer.module.scss"


export type SampleReviewContainerProps = {
    children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

export default function SampleReviewContainer(
    sampleReviewContainerProps: SampleReviewContainerProps
) {
    return <div className={styles.sample_review_container} {...sampleReviewContainerProps}>{sampleReviewContainerProps?.children}</div>;
}
