import { createSlice } from "@reduxjs/toolkit"

/*Débute logOut, sécurité*/
const initialState = {
    token: null, 
    isLogIn: false, 
    status: "pending",
    error: null
}

const authSlice = createSlice ({
    name: "auth",
    initialState, 
    reducers: {
        logInSuccess: (state, action) => {
            state.token = action.payload
            state.isLogIn = true
            state.error = null
        },
        logInFailed: (state, action) => {
            state.error = action.payload
        },
        logOut: (state) => {
            state.token = null
            state.isLogIn = false 
            state.error = null
        }
    }
})

export const { logInSuccess, logInFailed, logOut } = authSlice.actions

export default authSlice.reducer