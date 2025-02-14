import BaseChip from "../chip/baseChip.component"
import styles from "./chatTextbox.module.scss"


export type ChatTextboxProps = {

}   

export default function ChatTextbox (chatTextboxProps: ChatTextboxProps) {
    return (
        <div className={styles.chat_box_container}>
            <input type="text" name="" id="" className={styles.chat_box_input}/>
            <div className={styles.chat_box_chip_container}>
                <BaseChip>Search</BaseChip>
                <BaseChip>Reason</BaseChip>
            </div>
        </div>
    )
}