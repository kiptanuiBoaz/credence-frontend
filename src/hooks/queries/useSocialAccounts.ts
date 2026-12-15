"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TSocialAccount } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export async function fetchSocialAccounts() {
    return apiClient.get<TSocialAccount[]>("/creators/me/accounts/");
}

interface ISocialAccountsParams {
    enabled?: boolean;
}

export const useSocialAccounts = ({ enabled = true }: ISocialAccountsParams = {}) => {
    return useQuery({
        queryKey: queryKeys.socialAccounts,
        queryFn: fetchSocialAccounts,
        enabled,
    });
};
