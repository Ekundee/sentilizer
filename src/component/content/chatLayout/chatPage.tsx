import { usePredictSentimentMutation } from '@/api/chat.api';
import ChatBubble from '@/component/card/chatBubble.component';
import SampleReviewContainer from '@/component/container/sampleReviewContainer';
import { RightArrowIcon } from '@/component/svg/rightArrow';
import ChatTextbox, { handlePredictApiResponse } from '@/component/textbox/chatTextbox';
import { PredictSentimentRequestProps } from '@/model/request/chat/predictSentiment.request';
import { RootState } from '@/store';
import { chat, IChatState } from '@/store/chat';
import { useDispatch, useSelector } from 'react-redux';

import styles from './chatPage.module.scss';

export default function ChatPage() {
    const chatState = useSelector((state: RootState) => state.chat);
    const sampleReviewsConfig = [
        // "Avengers is a great movie",
        // "Oh my gosh, you should try SWAT!!",
        // "Rebel ridge looked like it had no plot",
        // "Love is blind is an interesting movie",
        "Honestly, this movie blew my mind. It’s one of those rare films that makes you think but still keeps the action intense. The dream layers were so cool to watch, and the ending had me debating for days.",
        "This one’s like stepping into a quirky little world where everything is colorful and weirdly charming. The characters are super fun, and the whole thing just feels like a perfect little storybook come to life.",
        "I really wanted to like this because I love the show, but it just didn’t work. The acting felt stiff, and some parts of the story were really hard to follow. It just missed the magic the original had.",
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
            chat.actions.setChats((prevChats: IChatState["chats"]) => [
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
                    chat.actions.setChats((prevChats: IChatState["chats"]) => [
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
                        chatState?.chats?.map((chat, index) => (
                            <ChatBubble
                                key={index}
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
                            Let&apos;s analyze movie reviews!!
                        </span>
                        <br />
                        <span>Begin with any of these sample reviews</span>

                        <div className={styles.sample_review_container_div}>
                            {sampleReviewsConfig.map((sampleReviews, index) => (
                                <SampleReviewContainer
                                key={index}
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
