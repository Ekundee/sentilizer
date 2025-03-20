import ChatBubble from "@/component/card/chatBubble.component";
import styles from "./chatPage.module.scss";
import ChatTextbox, {
    handlePredictApiResponse,
} from "@/component/textbox/chatTextbox";
import ChatMainSectionNavbar from "@/component/navbar/chatMainSectionNavbar";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import SampleReviewContainer from "@/component/container/sampleReviewContainer";
import { RightArrowIcon } from "@/component/svg/rightArrow";
import { chat } from "@/store/chat";
import { PredictSentimentRequestProps } from "@/model/request/chat/predictSentiment.request";
import { usePredictSentimentMutation } from "@/api/chat.api";

export default function ChatPage() {
    const chatState = useSelector((state: RootState) => state.chat);
    const sampleReviewsConfig = [
        "Avengers is a great movie",
        "Oh my gosh, you should try SWAT!!",
        "Rebel ridge looked like it had no plot",
        "Love is blind is an interesting movie",
    ];

    const dispatch = useDispatch();
    const [predictSentiment] = usePredictSentimentMutation();

    const handleClickSampleReviews = (samplereview: string) => {
        console.log(samplereview);
        const newUserMessage = {
            text: samplereview,
            sender: true,
        };
        dispatch(
            chat.actions.setChats((prevChats: any = []) => [
                ...prevChats,
                newUserMessage,
            ])
        );

        const body: PredictSentimentRequestProps = {
            reviews: [
                {
                    text: samplereview,
                },
            ],
        };
        predictSentiment(body).then(({ data }) => {
            if (data) {
                dispatch(
                    chat.actions.setChats((prevChats: any) => [
                        ...prevChats,
                        handlePredictApiResponse(data),
                    ])
                );
            }
        });
    };

    return (
        <div className={styles.chat_page_container}>
            {/* <ChatMainSectionNavbar /> */}
            {chatState?.chats?.length > 0 && (
                <div
                    className={styles.chat_page_messages_container}
                    style={{
                        alignItems: "space-between",
                    }}
                >
                    {chatState?.chats &&
                        chatState?.chats?.map((chat) => (
                            <ChatBubble
                                sender={chat?.sender}
                                text={chat?.text}
                            />
                        ))}
                </div>
            )}

            <div className={styles.chat_page_footer_div}>
                {chatState?.chats?.length == 0 && (
                    <div>
                        <span className={styles.chat_page_header_text}>
                            Hi, There,
                        </span>
                        <br />
                        <span className={styles.chat_page_header_text}>
                            Let's analyze movie reviews!!
                        </span>
                        <br />
                        <span>Begin with any of these sample reviews</span>

                        <div className={styles.sample_review_container_div}>
                            {sampleReviewsConfig.map((sampleReviews, index) => (
                                <SampleReviewContainer
                                    onClick={() =>
                                        handleClickSampleReviews(sampleReviews)
                                    }
                                >
                                    <span>{sampleReviews}</span>
                                    <RightArrowIcon
                                        width={20}
                                        height={20}
                                        color="var(--color2)"
                                    />
                                </SampleReviewContainer>
                            ))}
                        </div>
                    </div>
                )}
                <ChatTextbox />
            </div>
        </div>
    );
}
