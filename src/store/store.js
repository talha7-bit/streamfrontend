import { configureStore } from "@reduxjs/toolkit";

import requestReducer from "./requestStore.js"


const store=configureStore({
    reducer:{
        request:requestReducer
    }
})

export default store