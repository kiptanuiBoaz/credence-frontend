"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TCreatorKyc } from "@/types/api.types";

const creatorKycKey = ["creator", "kyc"] as const;

export const useCreatorKyc = () =>
    useQuery({
        queryKey: creatorKycKey,
        queryFn: () => apiClient.get<TCreatorKyc>("/creators/me/kyc/"),
    });

export const useSubmitCreatorKyc = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (form: FormData) =>
            apiClient.post<TCreatorKyc>("/creators/me/kyc/", form, {
                headers: { "Content-Type": "multipart/form-data" },
            }),
        onSuccess: (data) => queryClient.setQueryData(creatorKycKey, data),
    });
};
