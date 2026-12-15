"use client";

import { usePathname } from "next/navigation";
import { OrganizationOwnerWorkspace } from "@/components/organization-owner/OrganizationOwnerWorkspace";
import { ResearchAnalystWorkspace } from "@/components/research-analyst/ResearchAnalystWorkspace";
import { CampaignManagerWorkspace } from "@/components/campaign-manager/CampaignManagerWorkspace";
import { InfluencerAuditorWorkspace } from "@/components/influencer-auditor/InfluencerAuditorWorkspace";
import { CreatorWorkspace } from "@/components/creator/CreatorWorkspace";
import { PlatformAdminWorkspace } from "@/components/platform-admin/PlatformAdminWorkspace";
import { useDemoSession } from "@/components/WorkspaceGuard";
import { DemoRole } from "@/services/demo-auth";

export default function WorkspaceSectionPage() {
  const pathname = usePathname();
  const session = useDemoSession();
  const section = pathname.split("/")[2] || "overview";

  if (!session) return null;
  switch (session.role) {
    case DemoRole.ORGANIZATION_OWNER:
      return <OrganizationOwnerWorkspace section={section} />;
    case DemoRole.RESEARCH_ANALYST:
      return <ResearchAnalystWorkspace section={section} />;
    case DemoRole.CAMPAIGN_MANAGER:
      return <CampaignManagerWorkspace section={section} />;
    case DemoRole.INFLUENCER_AUDITOR:
      return <InfluencerAuditorWorkspace section={section} />;
    case DemoRole.CREATOR:
      return <CreatorWorkspace section={section} />;
    case DemoRole.PLATFORM_ADMIN:
      return <PlatformAdminWorkspace section={section} />;
  }
}
