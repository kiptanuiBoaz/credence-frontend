"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TCreatorProfile } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export async function fetchCreatorProfile() {
    return apiClient.get<TCreatorProfile>("/creators/me/");
}

interface ICreatorProfileParams {
    enabled?: boolean;
}

export const useCreatorProfile = ({ enabled = true }: ICreatorProfileParams = {}) => {
    return useQuery({
        queryKey: queryKeys.creatorProfile,
        queryFn: fetchCreatorProfile,
        enabled,
    });
};
