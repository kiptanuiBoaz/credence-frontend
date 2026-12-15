"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TDiscoveryFilters, TPublicCreator } from "@/types/api.types";
import { queryKeys } from "./query-keys";

interface IDiscoverCreatorsParams {
    filters: TDiscoveryFilters;
    enabled?: boolean;
}

export const useDiscoverCreators = ({
    filters,
    enabled = true,
}: IDiscoverCreatorsParams) => {
    return useQuery({
        queryKey: queryKeys.creators(filters),
        queryFn: async () => {
            return apiClient.get<TPublicCreator[]>("/creators/", { params: filters });
        },
        enabled,
    });
};
