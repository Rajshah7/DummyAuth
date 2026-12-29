import { configureStore } from "@reduxjs/toolkit";
import reducer from "../AuthSlice/AuthSlice";

const store = configureStore({
    reducer: {
        user: reducer
    }
});

export default store;