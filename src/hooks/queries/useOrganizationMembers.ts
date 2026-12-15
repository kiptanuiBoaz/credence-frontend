"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TOrganizationInvitation, TOrganizationMember } from "@/types/api.types";

const membersKey = (organization: string) => ["organizations", organization, "members"] as const;
const invitationsKey = (organization: string) => ["organizations", organization, "invitations"] as const;

export const useOrganizationMembers = ({ organization, enabled = true }: { organization?: string; enabled?: boolean }) => {
    return useQuery({
        queryKey: membersKey(organization ?? ""),
        queryFn: () => apiClient.get<TOrganizationMember[]>(`/organizations/${organization}/members/`),
        enabled: enabled && Boolean(organization),
    });
};

export const useOrganizationInvitations = ({ organization, enabled = true }: { organization?: string; enabled?: boolean }) => {
    return useQuery({
        queryKey: invitationsKey(organization ?? ""),
        queryFn: () => apiClient.get<TOrganizationInvitation[]>(`/organizations/${organization}/invitations/`),
        enabled: enabled && Boolean(organization),
    });
};

export const useInviteOrganizationMember = (organization: string) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { email: string; role: TOrganizationInvitation["role"] }) =>
            apiClient.post<TOrganizationInvitation>(`/organizations/${organization}/invitations/`, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: invitationsKey(organization) }),
    });
};
