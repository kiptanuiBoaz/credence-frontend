"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { TSocialProvider } from "@/types/api.types";

export const useSocialProviders = () =>
    useQuery({
        queryKey: ["auth", "social-providers"],
        queryFn: () =>
            apiClient.get<{ providers: TSocialProvider[] }>("/auth/social-providers/"),
        staleTime: Infinity,
    });
