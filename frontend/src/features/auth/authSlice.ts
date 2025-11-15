import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { api } from "../../api/axios"
import { AuthState } from "./authTypes"

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: { email: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post("/Auth/login", data)
      return res.data
    } catch (e: any) {
      return thunkAPI.rejectWithValue(e.response.data.message || "Login failed")
    }
  }
)

export const verifyUser = createAsyncThunk(
  "auth/verifyUser",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/Auth/verify")
      return res.data
    } catch {
      return thunkAPI.rejectWithValue("Not authenticated")
    }
  }
)

export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async () => {
    await api.post("/Auth/logout")
    return true
  }
)

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  verifying: true,
  error: null
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.Data
        state.token = action.payload.token
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(verifyUser.pending, state => {
        state.verifying = true
      })
      .addCase(verifyUser.fulfilled, (state, action) => {
        state.verifying = false
        state.user = action.payload.data
        state.token = action.payload.AccessToken
      })
      .addCase(verifyUser.rejected, state => {
        state.verifying = false
        state.user = null
        state.token = null
      })
      .addCase(logoutUser.fulfilled, state => {
        state.user = null
        state.token = null
        state.error = null
      })
  }
})

export default authSlice.reducer
