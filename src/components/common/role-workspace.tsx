"use client";

import { WorkspacePage } from "@/components/workspace-page";
import type { DemoRole } from "@/lib/demo-auth";

export function RoleWorkspace({
  section,
  role,
}: {
  section: string;
  role: DemoRole;
}) {
  return <WorkspacePage section={section} role={role} />;
}
