"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TOrganization } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useAcceptInvitation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (token: string) =>
            apiClient.post<TOrganization>(`/invitations/${token}/accept/`),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.organizations }),
    });
};
