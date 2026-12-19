import { createSlice , createAsyncThunk, isRejectedWithValue, Tuple } from "@reduxjs/toolkit"

const API_URL = "http://localhost:8000/api/user"

export const registerUser = createAsyncThunk('auth/register' , 
    async({firstname , lastname , email , password, avatar} , {rejectWithValue}) =>{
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
            return rejectWithValue(err.message)
        }
    }
)


export const loginUser = createAsyncThunk("auth/login" , 
    async({email , password} , {rejectWithValue})=>{
        
        try {
            const response = await fetch (`${API_URL}/login`,{
            method:"POST",
            headers: {"Content-Type": "application/json"},
            body:JSON.stringify({email , password})
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message || "Ошибка входа")

            }
            localStorage.setItem("token", data.token)
            return data
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)


export const fetchProfile = createAsyncThunk("auth/profile", 
    async(_ , {getState , rejectWithValue})=>{
        try {
            const token = getState().auth.token
            if (!token) {
                return rejectWithValue("Нет токена")
            }
            const response = await fetch(`${API_URL}/me`, {
                headers: {"Authorization": `Bearer ${token}`},
            })
            const data = await response.json()
            if (!response.ok) {
                throw new Error(data.message) || "Ошибка при получении профиля"
            }
            return data
        } catch (error) {
            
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
            state.user = null
            state.token = null
            state.error = null

            localStorage.removeItem("token")
        },
        
        
    },

    extraReducers: (builder)=>{
            builder.addCase(registerUser.pending, (state)=>{
                state.loading = true
                state.error = null
            }).addCase(registerUser.fulfilled , (state, action) =>{
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload.user
            }).addCase(registerUser.rejected ,(state , action) =>{
                state.loading = false
                state.error = action.payload.error
            }).addCase(fetchProfile.pending , (state , action) =>{
                state.loading = true
                state.error = null
            }).addCase(fetchProfile.fulfilled , (state , action) =>{
                state.loading = false
                state.token = action.payload.token
                state.user = action.payload
            }).addCase(fetchProfile.rejected , (state , action) =>{
                state.loading = false
                state.error = action.payload.error
            })
        }
    
    
})

export default authSlice