"use client";

import { RoleWorkspace } from "@/components/common/role-workspace";
import { DemoRole } from "@/lib/demo-auth";

export function OrganizationOwnerWorkspace({ section }: { section: string }) {
  return <RoleWorkspace section={section} role={DemoRole.ORGANIZATION_OWNER} />;
}
