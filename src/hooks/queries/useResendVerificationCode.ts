"use client";

import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import { ensureCsrfCookie } from "./ensure-csrf-cookie";

export const useResendVerificationCode = () => {
    return useMutation({
        mutationFn: async () => {
            await ensureCsrfCookie();
            return apiClient.post("/_allauth/browser/v1/auth/email/verify/resend");
        },
    });
};
