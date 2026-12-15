"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TCurrentUser } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export async function fetchCurrentUser() {
    return apiClient.get<TCurrentUser>("/auth/me/");
}

interface ICurrentUserParams {
    enabled?: boolean;
}

export const useCurrentUser = ({ enabled = true }: ICurrentUserParams = {}) => {
    return useQuery({
        queryKey: queryKeys.currentUser,
        queryFn: fetchCurrentUser,
        enabled,
    });
};
