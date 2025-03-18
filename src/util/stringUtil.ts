export class StringUtil {
    static isStringNullOrEmpty(text: string) {
        if (text == "" || typeof text === undefined || text == null){
            return true;
        }else{
            return false;
        }
    }
}
