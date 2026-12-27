import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    const response = await fetch(USERS_URL);

    if (!response.ok) {
      return rejectWithValue(`Unable to load users (${response.status}).`);
    }

    return response.json();
  },
);

const initialState = {
  users: [],
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser(state, action) {
      state.users.push(action.payload);
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        const fetchedIds = new Set(action.payload.map((user) => user.id));
        const locallyAddedUsers = state.users.filter((user) => !fetchedIds.has(user.id));
        state.users = [...action.payload, ...locallyAddedUsers];
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        if (state.users.length === 0) {
          state.error =
            action.payload ?? action.error.message ?? 'Unable to load users.';
        } else {
          state.error = null;
        }
      });
  },
});

export const { addUser } = userSlice.actions;

export const selectAllUsers = (state) => state.users.users;

export default userSlice.reducer;
