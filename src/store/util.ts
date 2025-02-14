import { DrawerComponentNameEnum } from "@/enum/drawar.enum";
import { createSlice } from "@reduxjs/toolkit";

export type UtilInitialState = {
    drawer?: {
        isOpen?: boolean,
        componentName?: DrawerComponentNameEnum
    }
}

export const utilState = createSlice({
    name: "util",

    initialState: {
        drawer: {
            isOpen: true,
            componentName: DrawerComponentNameEnum.NAVBAR
        }
    } as UtilInitialState,

    reducers: {
        setState (state: UtilInitialState, action: {payload : UtilInitialState}){
            state.drawer = action.payload.drawer
        }
    }
})