"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TAccountCredentials } from "@/types/api.types";
import { ensureCsrfCookie } from "./ensure-csrf-cookie";
import { queryKeys } from "./query-keys";

export function useAllauthAuthMutation(endpoint: "signup" | "login") {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (credentials: TAccountCredentials) => {
            await ensureCsrfCookie();
            return await apiClient.post(
                `/_allauth/browser/v1/auth/${endpoint}`,
                credentials,
                { expectedStatuses: endpoint === "signup" ? [401, 409] : [401] },
            );
        },
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.currentUser }),
                queryClient.invalidateQueries({ queryKey: queryKeys.organizations }),
                queryClient.invalidateQueries({ queryKey: queryKeys.creatorProfile }),
            ]);
        },
    });
}
