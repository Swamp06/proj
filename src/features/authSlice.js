import { createSlice , createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit"

const API_URL = "http:://localhost:8000/api/user"

export const registerUser = createAsyncThunk('auth/register' , 
    async({firstname , lastname , email , password, avatar} , {isRejectedWithValue}) =>{
        try {
            const response = await fetch(`${API_URL}/register` , {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({firstname , lastname , email , password, avatar})
            })

            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message) || "Ошибка при регистрации"
                
            }

            localStorage.setItem("token" , data.token)
        } catch (err) {
            
        }
    }
)
