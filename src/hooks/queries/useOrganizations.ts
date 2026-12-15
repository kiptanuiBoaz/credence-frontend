"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TOrganization } from "@/types/api.types";
import { queryKeys } from "./query-keys";

export async function fetchOrganizations() {
    return apiClient.get<TOrganization[]>("/organizations/");
}

interface IOrganizationsParams {
    enabled?: boolean;
}

export const useOrganizations = ({ enabled = true }: IOrganizationsParams = {}) => {
    return useQuery({
        queryKey: queryKeys.organizations,
        queryFn: fetchOrganizations,
        enabled,
    });
};
