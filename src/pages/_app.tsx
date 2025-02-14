import BaseLayout from "@/layout/base.Layout";
import { AppProps } from "next/app";
import "../styles/globals.css"


export default function App ({Component, pageProps}: AppProps){
    return (
        <BaseLayout>
            <Component {...pageProps}/>
        </BaseLayout>
    )
}