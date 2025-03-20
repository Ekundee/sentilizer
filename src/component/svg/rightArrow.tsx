import React from "react";
import type { SVGProps } from "react";

export function RightArrowIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            {...props}
        >
            <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m19 12l-6-6m6 6l-6 6m6-6H5"
            ></path>
        </svg>
    );
}
