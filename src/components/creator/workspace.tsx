"use client";

import { RoleWorkspace } from "@/components/common/role-workspace";
import { DemoRole } from "@/lib/demo-auth";

export function CreatorWorkspace({ section }: { section: string }) {
  return <RoleWorkspace section={section} role={DemoRole.CREATOR} />;
}
