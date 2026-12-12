import { configureStore } from "@reduxjs/toolkit";
import authSlice, { registerUser } from "../features/authSlice";


export const store = configureStore({
    reducer:{
        auth: authSlice
         
    }
})