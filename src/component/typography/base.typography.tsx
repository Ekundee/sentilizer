
export type BaseTypographyProps = {
    children: React.ReactNode
    containerStyle?: React.CSSProperties
}

export default function BaseTypography (baseTypographyProps: BaseTypographyProps) {
    return (
        <p style={baseTypographyProps?.containerStyle}>
            {baseTypographyProps?.children}
        </p>
    )
}