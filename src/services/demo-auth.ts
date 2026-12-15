export enum DemoRole {
    ORGANIZATION_OWNER = "ORGANIZATION_OWNER",
    RESEARCH_ANALYST = "RESEARCH_ANALYST",
    CAMPAIGN_MANAGER = "CAMPAIGN_MANAGER",
    INFLUENCER_AUDITOR = "INFLUENCER_AUDITOR",
    CREATOR = "CREATOR",
    PLATFORM_ADMIN = "PLATFORM_ADMIN",
}

export const demoRoles = Object.values(DemoRole);

export const roleLabels: Record<DemoRole, string> = {
    [DemoRole.ORGANIZATION_OWNER]: "Organization Owner",
    [DemoRole.RESEARCH_ANALYST]: "Research Analyst",
    [DemoRole.CAMPAIGN_MANAGER]: "Campaign Manager",
    [DemoRole.INFLUENCER_AUDITOR]: "Influencer Auditor",
    [DemoRole.CREATOR]: "Creator",
    [DemoRole.PLATFORM_ADMIN]: "Platform Admin",
};

export type TDemoSession = {
    email: string;
    name: string;
    role: DemoRole;
    organization: string;
};

export const sessionStorageKey = "credence.auth-session";
export const sessionChangeEvent = "credence:demo-session-change";

export const sectionLabels = {
    overview: "Overview",
    discover: "Discover creators",
    creators: "Creator database",
    audits: "Influencer audits",
    campaigns: "Campaigns",
    reports: "Reports",
    integrations: "Integrations",
    settings: "Workspace settings",
    "creator-overview": "Creator overview",
    profile: "Profile management",
    "connected-accounts": "Connected accounts",
    organizations: "Organizations",
    "platform-users": "Platform users",
    "data-ops": "Data operations",
    "ai-review": "AI review queue",
    compliance: "Compliance",
    support: "Support requests",
} as const;

export type TWorkspaceSection = keyof typeof sectionLabels;

type TRoleDetails = {
    description: string;
    home: TWorkspaceSection;
    navigation: TWorkspaceSection[];
};

export const roleDetails: Record<DemoRole, TRoleDetails> = {
    [DemoRole.ORGANIZATION_OWNER]: {
        description: "Workspace, team, integrations and intelligence",
        home: "overview",
        navigation: [
            "overview",
            "discover",
            "creators",
            "audits",
            "campaigns",
            "reports",
            "integrations",
            "settings",
        ],
    },
    [DemoRole.RESEARCH_ANALYST]: {
        description: "Creator research, evidence and reporting",
        home: "overview",
        navigation: ["overview", "discover", "creators", "audits", "reports"],
    },
    [DemoRole.CAMPAIGN_MANAGER]: {
        description: "Discovery, shortlists and campaign delivery",
        home: "overview",
        navigation: ["overview", "discover", "creators", "campaigns", "reports"],
    },
    [DemoRole.INFLUENCER_AUDITOR]: {
        description: "Evidence-backed creator due diligence",
        home: "overview",
        navigation: ["overview", "creators", "audits", "reports"],
    },
    [DemoRole.CREATOR]: {
        description: "Your profile, connected accounts and analytics",
        home: "creator-overview",
        navigation: ["creator-overview", "profile", "connected-accounts"],
    },
    [DemoRole.PLATFORM_ADMIN]: {
        description: "Platform operations, compliance and AI quality",
        home: "overview",
        navigation: [
            "overview",
            "organizations",
            "platform-users",
            "integrations",
            "data-ops",
            "ai-review",
            "compliance",
            "support",
        ],
    },
};

export function isDemoRole(value: unknown): value is DemoRole {
    return (
        typeof value === "string" &&
        (Object.values(DemoRole) as string[]).includes(value)
    );
}

export function isDemoSession(value: unknown): value is TDemoSession {
    if (!value || typeof value !== "object") return false;
    const session = value as Partial<TDemoSession>;
    return (
        typeof session.email === "string" &&
        typeof session.name === "string" &&
        typeof session.organization === "string" &&
        isDemoRole(session.role)
    );
}