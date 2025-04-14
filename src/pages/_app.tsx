import BaseLayout from "@/layout/base.Layout";
import { AppProps } from "next/app";
import "../styles/globals.scss"
import { Provider } from "react-redux";
import store from "@/store";
import { GoogleAnalytics } from "nextjs-google-analytics";


export default function App ({Component, pageProps}: AppProps){
    return (
        <Provider store={store}>
            <BaseLayout>
            <GoogleAnalytics trackPageViews />
                <Component {...pageProps}/>
            </BaseLayout>
        </Provider>
    )
}