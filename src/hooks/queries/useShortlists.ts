"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TShortlist } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export const useShortlists = () => {
    return useQuery({
        queryKey: queryKeys.shortlists,
        queryFn: () => apiClient.get<TShortlist[]>("/shortlists/"),
    });
};

export const useCreateShortlist = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { organization: string; name: string }) =>
            apiClient.post<TShortlist>("/shortlists/", data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.shortlists }),
    });
};

export const useAddShortlistItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ shortlist, creator }: { shortlist: string; creator: string }) =>
            apiClient.post(`/shortlists/${shortlist}/items/`, { creator }),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.shortlists }),
    });
};

export const useRemoveShortlistItem = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (uid: string) => apiClient.delete(`/shortlist-items/${uid}/`),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.shortlists }),
    });
};
