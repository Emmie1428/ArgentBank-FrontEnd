import { createSlice } from "@reduxjs/toolkit";

/*Débute logOut, sécurité*/
const initialState = {
    firstName: "",
    lastName: "", 
    email: ""
}

const userSlice = createSlice ({
    name: "user",
    initialState,
    reducers: {
        /*Affiche au chargement*/
        setUser: (state,action) => {
            state.firstName = action.payload.firstName  
            state.lastName = action.payload.lastName 
            state.email = action.payload.email
        },
        /*Modifie*/
        updateUser: (state, action) => {
            state.firstName = action.payload.firstName
            state.lastName = action.payload.lastName
        },
        /*Efface suite au logOut, sécurité*/
        clearUser: (state) => {
            state.firstName = "", 
            state.lastName = "",
            state.email=""
        }
    }
})

export const { setUser, updateUser, clearUser} = userSlice.actions 

export default userSlice.reducer