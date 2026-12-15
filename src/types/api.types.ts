import type { RawAxiosRequestHeaders } from "axios";

export type TRequestMode = "in-app" | "anonymous";

export type TRequestOptions = {
    headers?: Partial<RawAxiosRequestHeaders>;
    params?: object;
    mode?: TRequestMode;
    expectedStatuses?: number[];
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

export type TKycStatus = "not_started" | "pending" | "verified" | "rejected";
export type TCreatorKyc = {
    uid?: string;
    legal_name?: string;
    date_of_birth?: string;
    nationality?: string;
    address_line_1?: string;
    address_line_2?: string;
    city?: string;
    country?: string;
    id_type?: "national_id" | "passport" | "driving_license";
    status: TKycStatus;
    review_note?: string;
    submitted_at?: string;
    reviewed_at?: string | null;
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
export type TOnboardingIntent = "organization" | "creator";
export type TOnboarding = { intent: TOnboardingIntent | null; completed_at: string | null };
export type TOrganizationMember = {
    uid: string;
    name: string;
    email: string;
    role: "administrator" | "member";
    created_at: string;
};
export type TOrganizationInvitation = {
    uid: string;
    email: string;
    role: "administrator" | "member";
    created_at: string;
    expires_at: string;
    accepted_at: string | null;
    is_expired: boolean;
};
export type TAuthStatus = { status: number; flows?: unknown[]; meta?: Record<string, unknown> };
export type TSocialProvider = {
    id: "google" | "facebook" | "instagram" | "twitter_oauth2" | "linkedin_oauth2";
    label: string;
};

export type TAudit = {
    uid: string;
    organization: string;
    creator: string;
    creator_name: string;
    title: string;
    summary: string;
    findings: Record<string, unknown>[];
    sources: { url: string; captured_at: string; label?: string }[];
    status: "draft" | "in_review" | "evidence_needed" | "approved";
    collected_at: string | null;
    created_at: string;
    updated_at: string;
    retention_until: string;
};

export type TShortlistItem = {
    uid: string;
    creator: string;
    creator_name: string;
    note: string;
    created_at: string;
};

export type TShortlist = {
    uid: string;
    name: string;
    created_by_subject: string;
    items: TShortlistItem[];
    created_at: string;
};
