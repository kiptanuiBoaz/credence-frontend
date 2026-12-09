"use client";

import { RoleWorkspace } from "@/components/common/role-workspace";
import { DemoRole } from "@/lib/demo-auth";

export function PlatformAdminWorkspace({ section }: { section: string }) {
  return <RoleWorkspace section={section} role={DemoRole.PLATFORM_ADMIN} />;
}
