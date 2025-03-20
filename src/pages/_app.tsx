import BaseLayout from "@/layout/base.Layout";
import { AppProps } from "next/app";
import "../styles/globals.scss"
import { Provider } from "react-redux";
import store from "@/store";


export default function App ({Component, pageProps}: AppProps){
    return (
        <Provider store={store}>
            <BaseLayout>
                <Component {...pageProps}/>
            </BaseLayout>
        </Provider>
    )
}