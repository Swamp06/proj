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
            return data
        } catch (err) {
            isRejectedWithValue(err.message)
        }
    }
)


const authSlice = createSlice({
    name: "auth",
    initialState:{
        user:null,
        token:localStorage.getItem('token') || null,
        loading:false,
        error:null
    },
    reducers:{
        logout: (state)=>{
            state.user = null,
            state.token = null,
            state.error = null 

            localStorage.removeItem("token")
        },
        
        
    },

    extraReducers: (builder)=>{
            builder.addCase(registerUser.pending, (store)=>{
                state.loading = true,
                state.error = null
            }).addCase(registerUser.fulfilled , (state, action) =>{
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
                state
            } ).addCase(registerUser.rejected ,(state , action) =>{
                state.loading = false
                state.error = action.payload.error
            })
        }
    
    
})
