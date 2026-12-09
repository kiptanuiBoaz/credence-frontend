"use client";

import { RoleWorkspace } from "@/components/common/role-workspace";
import { DemoRole } from "@/lib/demo-auth";

export function ResearchAnalystWorkspace({ section }: { section: string }) {
  return <RoleWorkspace section={section} role={DemoRole.RESEARCH_ANALYST} />;
}
