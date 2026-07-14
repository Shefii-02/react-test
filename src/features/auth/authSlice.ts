import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface FieldErrors {
  email?: string
  password?: string
}

interface AuthState {
  email: string
  password: string
  rememberMe: boolean
  showPassword: boolean
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  errors: FieldErrors
  formError: string | null
}

const initialState: AuthState = {
  email: '',
  password: '',
  rememberMe: false,
  showPassword: false,
  status: 'idle',
  errors: {},
  formError: null
}

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {}
  if (!email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!password) {
    errors.password = 'Enter your password.'
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }
  return errors
}

// UI-only mock submit: no real backend, just simulates a network delay
// so the interface has something real to respond to (loading state,
// success state, or a simulated failure).
export const submitLogin = createAsyncThunk<
  { email: string },
  void,
  { state: { auth: AuthState }; rejectValue: string }
>('auth/submitLogin', async (_, { getState, rejectWithValue }) => {
  const { email, password } = getState().auth
  await new Promise((resolve) => setTimeout(resolve, 1100))
  if (password === 'wrongpass') {
    return rejectWithValue('That email and password combination does not match.')
  }
  return { email }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    emailChanged(state, action: PayloadAction<string>) {
      state.email = action.payload
      if (state.errors.email) {
        state.errors.email = undefined
      }
      state.formError = null
    },
    passwordChanged(state, action: PayloadAction<string>) {
      state.password = action.payload
      if (state.errors.password) {
        state.errors.password = undefined
      }
      state.formError = null
    },
    rememberMeToggled(state) {
      state.rememberMe = !state.rememberMe
    },
    showPasswordToggled(state) {
      state.showPassword = !state.showPassword
    },
    validationFailed(state) {
      state.errors = validate(state.email, state.password)
    },
    formReset() {
      return initialState
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitLogin.pending, (state) => {
        state.status = 'loading'
        state.formError = null
      })
      .addCase(submitLogin.fulfilled, (state) => {
        state.status = 'succeeded'
      })
      .addCase(submitLogin.rejected, (state, action) => {
        state.status = 'failed'
        state.formError = action.payload ?? 'Something went wrong. Try again.'
      })
  }
})

export const {
  emailChanged,
  passwordChanged,
  rememberMeToggled,
  showPasswordToggled,
  validationFailed,
  formReset
} = authSlice.actions

export { validate }
export default authSlice.reducer
