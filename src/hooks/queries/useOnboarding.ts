"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TOnboarding, TOnboardingIntent } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const fetchOnboarding = () => apiClient.get<TOnboarding>("/onboarding/");

export const useOnboarding = () => {
    const queryClient = useQueryClient();
    const query = useQuery({
        queryKey: queryKeys.onboarding,
        queryFn: fetchOnboarding,
    });
    const mutation = useMutation({
        mutationFn: (intent: TOnboardingIntent) =>
            apiClient.put<TOnboarding>("/onboarding/", { intent }),
        onSuccess: (data) => queryClient.setQueryData(queryKeys.onboarding, data),
    });
    return { query, mutation };
};
