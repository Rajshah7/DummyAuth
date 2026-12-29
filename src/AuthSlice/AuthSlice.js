import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    user: null
};

const AuthSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        loginData: (state, action) => {
            state.user = {
                id: action.payload.id,
                token: action.payload.token
            };
        },

        logout: (state) => {
            state.user = null;
        }
    }
});

export const { loginData, logout } = AuthSlice.actions;

export default AuthSlice.reducer;