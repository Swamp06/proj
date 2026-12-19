import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:8000/api/user";

// --- THUNKS ---

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ firstname, lastname, email, password, avatar }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstname, lastname, email, password, avatar }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Ошибка регистрации");
      
      localStorage.setItem("token", data.token);
      return data; // Ожидаем { token: "...", user: {...} }
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Ошибка входа");
      
      localStorage.setItem("token", data.token);
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const fetchProfile = createAsyncThunk(
  "auth/profile",
  async (_, { getState, rejectWithValue }) => {
    // ЗАЩИТА ОТ КРАША: Проверяем, существует ли вообще slice auth
    const state = getState();
    if (!state.auth) {
      return rejectWithValue("Redux state auth not found");
    }
    
    const token = state.auth.token;
    if (!token) {
      return rejectWithValue("Нет токена");
    }

    try {
      const res = await fetch(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Ошибка профиля");
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// --- SLICE ---

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => { 
        s.loading = false; 
        s.token = a.payload.token; 
        s.user = a.payload.user; 
      })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      
      // Login
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => { 
        s.loading = false; 
        s.token = a.payload.token; 
        s.user = a.payload.user; 
      })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })

      // Profile
      .addCase(fetchProfile.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchProfile.fulfilled, (s, a) => { 
        s.loading = false; 
        s.user = a.payload; 
      })
      .addCase(fetchProfile.rejected, (s, a) => { 
        s.loading = false; 
        s.error = a.payload; 
      });
  },
});


export default authSlice