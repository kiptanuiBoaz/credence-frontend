import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./slices/authSlice";

const persistedAuthReducer = persistReducer(
    {
        key: "auth",
        storage,
        whitelist: ["session"],
        version: 1,
    },
    authReducer,
);

const rootReducer = combineReducers({ auth: persistedAuthReducer });

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ["persist/PERSIST", "persist/REHYDRATE", "persist/PURGE"],
            },
        }),
});

export const persistor = persistStore(store);
export type TRootState = ReturnType<typeof store.getState>;
export type TAppDispatch = typeof store.dispatch;
