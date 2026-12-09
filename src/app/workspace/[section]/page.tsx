"use client";

import { usePathname } from "next/navigation";
import { OrganizationOwnerWorkspace } from "@/components/organization-owner/workspace";
import { ResearchAnalystWorkspace } from "@/components/research-analyst/workspace";
import { CampaignManagerWorkspace } from "@/components/campaign-manager/workspace";
import { InfluencerAuditorWorkspace } from "@/components/influencer-auditor/workspace";
import { CreatorWorkspace } from "@/components/creator/workspace";
import { PlatformAdminWorkspace } from "@/components/platform-admin/workspace";
import { useDemoSession } from "@/components/workspace-guard";
import { DemoRole } from "@/lib/demo-auth";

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
