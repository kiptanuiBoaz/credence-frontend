"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TSocialAccount } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useConnectSocialAccount = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (account: Pick<TSocialAccount, "platform" | "handle">) => {
            return apiClient.post<TSocialAccount>("/creators/me/accounts/", account);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socialAccounts });
            queryClient.invalidateQueries({ queryKey: queryKeys.creatorProfile });
            queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
        },
    });
};
