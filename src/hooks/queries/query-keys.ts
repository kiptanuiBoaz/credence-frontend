import type { TDiscoveryFilters } from "@/types/api.types";

export const queryKeys = {
    currentUser: ["auth", "current-user"] as const,
    creatorProfile: ["creator", "profile"] as const,
    socialAccounts: ["creator", "social-accounts"] as const,
    organizations: ["organizations"] as const,
    onboarding: ["auth", "onboarding"] as const,
    audits: ["audits"] as const,
    shortlists: ["shortlists"] as const,
    creators: (filters: TDiscoveryFilters) => ["creators", filters] as const,
};
