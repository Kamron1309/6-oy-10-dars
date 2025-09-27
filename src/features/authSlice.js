import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// Login
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, { dispatch, rejectWithValue }) => {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const user = users.find(
        (u) =>
          (u.email === username || u.phone === username) &&
          u.password === password
      );

      if (user) {
        const userData = { ...user };
        delete userData.password;
        localStorage.setItem("currentUser", JSON.stringify(userData));
        return userData;
      } else {
        return rejectWithValue("Invalid username or password");
      }
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Register
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async ({ name, email, phone, password }, { rejectWithValue }) => {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");

      const existingUser = users.find(
        (u) => u.email === email || u.phone === phone
      );
      if (existingUser) {
        return rejectWithValue("User with this email or phone already exists");
      }

      const newUser = {
        id: Date.now(),
        name,
        email,
        phone,
        password,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      const userData = { ...newUser };
      delete userData.password;
      localStorage.setItem("currentUser", JSON.stringify(userData));

      return userData;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      localStorage.removeItem("currentUser");
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    loadUser: (state) => {
      const currentUser = localStorage.getItem("currentUser");
      if (currentUser) {
        state.user = JSON.parse(currentUser);
        state.isAuthenticated = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearError, loadUser } = authSlice.actions;
export default authSlice.reducer;
