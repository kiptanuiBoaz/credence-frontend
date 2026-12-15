"use client";

import { useMutation } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import { useAppDispatch } from "@/hooks/useRedux";
import { clearSession } from "@/store/slices/authSlice";
import { ensureCsrfCookie } from "./ensure-csrf-cookie";

export function useAllauthLogout() {
    const dispatch = useAppDispatch();
    return useMutation({
        mutationFn: async () => {
            await ensureCsrfCookie();
            await apiClient.delete("/_allauth/browser/v1/auth/session");
        },
        onSuccess: () => dispatch(clearSession()),
    });
}
