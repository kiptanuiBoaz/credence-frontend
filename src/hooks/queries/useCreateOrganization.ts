"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TOrganization } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useCreateOrganization = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (name: string) => {
            return apiClient.post<TOrganization>("/organizations/", { name });
        },
        onSuccess: (organization) => {
            queryClient.setQueryData<TOrganization[]>(
                queryKeys.organizations,
                (items = []) => [...items, organization],
            );
            queryClient.invalidateQueries({ queryKey: queryKeys.currentUser });
        },
    });
};
