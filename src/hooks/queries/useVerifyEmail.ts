"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import { ensureCsrfCookie } from "./ensure-csrf-cookie";
import { queryKeys } from "./query-keys";

export const useVerifyEmail = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (code: string) => {
            await ensureCsrfCookie();
            return apiClient.post(
                "/_allauth/browser/v1/auth/email/verify",
                { key: code },
            );
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.currentUser }),
    });
};
