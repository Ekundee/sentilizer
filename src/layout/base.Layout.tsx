export type BaseLayoutProps = {
    children: React.ReactNode
}

export default function BaseLayout (baseLayoutProps: BaseLayoutProps) {
    return (
        <div>
            {baseLayoutProps?.children}
        </div>
    )
}