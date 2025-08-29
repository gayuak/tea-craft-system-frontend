import type {UserData} from "../model/UserData.ts";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {backendApi} from "../api.ts";


interface UserState {
    list: UserData[];
    error: string | null | undefined;
    user: UserData | null;
    loading: boolean;
    successMessage?: string;
}

const initialState: UserState = {
    list: [],
    user: null,
    error: null,
    loading: false,

};

export const createUser = createAsyncThunk(
    "auth/createUser",
    async (data: UserData) => {
        const response = await backendApi.post('/auth/register', data);
        const message = response.data.message;
        alert("User registered successfully! " + message);
    }
)

export const getAllUsers = createAsyncThunk(
    "auth/getAllUsers",
    async () => {
        const response = await backendApi.get('/user/all');
        return response.data;
    }
)

export const updateUser = createAsyncThunk(
    "auth/updateUser",
    async (data: UserData) => {
        const response = await backendApi.put(`/user/update/${data.username}`, data);
        const message = response.data.message;
        alert("User updated successfully! " + message);
    }
)

export const deleteUser = createAsyncThunk(
    "auth/deleteUser",
    async (username: string) => {
        const response = await backendApi.delete(`/user/delete/${username}`);
        const message = response.data.message;
        alert("User deleted successfully! " + message);
    }
)

export const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(createUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(getAllUsers.fulfilled, (state, action) => {
                state.list = action.payload;
            })
            .addCase(getAllUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(getAllUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(deleteUser.fulfilled, (state) => {
                state.loading = false;
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
            });
    },
})

export const userReducer = userSlice.reducer;