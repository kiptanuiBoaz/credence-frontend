"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TAudit } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useAudits = () => {
    return useQuery({
        queryKey: queryKeys.audits,
        queryFn: () => apiClient.get<TAudit[]>("/audits/"),
    });
};

export const useCreateAudit = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (audit: Pick<TAudit, "organization" | "creator" | "title" | "summary" | "sources">) =>
            apiClient.post<TAudit>("/audits/", {
                ...audit,
                findings: [],
                status: "in_review",
            }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.audits }),
    });
};
