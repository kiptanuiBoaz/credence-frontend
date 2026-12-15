"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import { queryKeys } from "./query-keys";

export const useDisconnectSocialAccount = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (uid: string) => {
            await apiClient.delete(`/creators/me/accounts/${uid}/`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.socialAccounts });
            queryClient.invalidateQueries({ queryKey: queryKeys.creatorProfile });
            queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
        },
    });
};
