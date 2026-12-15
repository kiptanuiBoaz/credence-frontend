import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TCurrentUser } from "@/types/api.types";
import type { TRootState } from "@/store";

type TAuthState = {
    session: {
        user: TCurrentUser;
        syncedAt: number;
    } | null;
    user: TCurrentUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
};

const initialState: TAuthState = {
    session: null,
    user: null,
    isAuthenticated: false,
    isLoading: true,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setSession(state, action: PayloadAction<TCurrentUser | null>) {
            state.user = action.payload;
            state.session = action.payload
                ? { user: action.payload, syncedAt: Date.now() }
                : null;
            state.isAuthenticated = Boolean(action.payload);
            state.isLoading = false;
        },
        clearSession(state) {
            state.session = null;
            state.user = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.isLoading = action.payload;
        },
        syncPersistedSession(state) {
            state.user = state.session?.user ?? null;
            state.isAuthenticated = Boolean(state.session?.user);
        },
    },
});

export const selectAuth = (state: TRootState) => state.auth;
export const selectCurrentUser = (state: TRootState) => state.auth.user;
export const selectIsAuthenticated = (state: TRootState) =>
    state.auth.isAuthenticated;
export const selectIsAuthLoading = (state: TRootState) => state.auth.isLoading;
export const selectAuthIsCurrent = (state: TRootState) =>
    Boolean(state.auth.session?.syncedAt) &&
    Date.now() - state.auth.session!.syncedAt < 60_000;

export const {
    setSession,
    clearSession,
    setLoading,
    syncPersistedSession,
} = authSlice.actions;
export default authSlice.reducer;
