import { configureStore, createSlice } from "@reduxjs/toolkit"

const requestSlice=configureStore({
    name:"request",
    initialState:{
        requests:[]
    },
    reducer:{
        addrequests:(state,action)=>{
            state.requests.push(action.payload)
        }
    }
})

export const {addrequests}=requestSlice.actions;
export default requestSlice.reducer;