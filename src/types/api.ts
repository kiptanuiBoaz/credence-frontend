import type { RawAxiosRequestHeaders } from "axios";

export type TRequestMode = "in-app" | "anonymous";

export type TRequestOptions = {
    headers?: Partial<RawAxiosRequestHeaders>;
    params?: object;
    mode?: TRequestMode;
};

export type TApiErrorOptions = {
    defaultMessage: string;
};

export type TCurrentUser = {
    subject: string;
    username: string;
    email: string;
    roles: { id: string; label: string; persona: string }[];
    organizations: { id: string; name: string; role: string }[];
    has_creator_profile: boolean;
};

export type TCreatorProfile = {
    uid: string;
    display_name: string;
    email: string;
    niche: string;
    location: string;
    audience_size: number;
    estimated_reach: number;
    updated_at: string;
};

export type TPublicCreator = Omit<TCreatorProfile, "email" | "updated_at"> & {
    platforms: string[];
};

export type TSocialAccount = {
    uid: string;
    platform: "instagram" | "tiktok" | "youtube" | "x";
    handle: string;
    created_at: string;
};

export type TOrganization = {
    uid: string;
    name: string;
    created_at: string;
    role: "administrator" | "member";
};

export type TDiscoveryFilters = {
    query?: string;
    niche?: string;
    min_audience?: number;
    max_audience?: number;
    min_reach?: number;
    max_reach?: number;
    sort?: "name" | "audience" | "reach";
};

export type TAccountCredentials = { email: string; password: string };
