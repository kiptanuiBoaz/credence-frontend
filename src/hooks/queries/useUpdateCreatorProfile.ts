"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TCreatorProfile } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useUpdateCreatorProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (updates: Partial<TCreatorProfile>) => {
            return apiClient.patch<TCreatorProfile>("/creators/me/", updates);
        },
        onSuccess: (profile) => {
            queryClient.setQueryData(queryKeys.creatorProfile, profile);
            queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
            queryClient.invalidateQueries({ queryKey: ["creators"] });
        },
    });
};
