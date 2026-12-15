"use client";

import { RoleWorkspace } from "@/components/common/RoleWorkspace";
import { DemoRole } from "@/services/demo-auth";

export function CampaignManagerWorkspace({ section }: { section: string }) {
  return <RoleWorkspace section={section} role={DemoRole.CAMPAIGN_MANAGER} />;
}
