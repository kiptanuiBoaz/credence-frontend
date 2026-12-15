"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCurrentUser } from "./useCurrentUser";
import { queryKeys } from "./query-keys";
import { clearSession, selectAuth, setLoading, setSession, syncPersistedSession } from "@/store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";

export const useAuthState = () => useAppSelector(selectAuth);

export const useSyncAuthState = () => {
    const dispatch = useAppDispatch();
    const auth = useAuthState();
    const userQuery = useQuery({
        queryKey: queryKeys.currentUser,
        queryFn: fetchCurrentUser,
        retry: false,
        staleTime: 30_000,
        refetchInterval: 60_000,
        refetchOnWindowFocus: true,
    });

    useEffect(() => {
        dispatch(syncPersistedSession());
    }, [dispatch]);

    useEffect(() => {
        if (userQuery.isPending) {
            dispatch(setLoading(true));
        } else if (userQuery.isSuccess) {
            dispatch(setSession(userQuery.data));
        } else if (userQuery.isError) {
            dispatch(clearSession());
        }
    }, [dispatch, userQuery.data, userQuery.isError, userQuery.isPending, userQuery.isSuccess]);

    return { ...auth, query: userQuery };
};
