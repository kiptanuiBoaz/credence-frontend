"use client";

import { WorkspacePage } from "@/components/WorkspacePage";
import type { DemoRole } from "@/services/demo-auth";

export function RoleWorkspace({
  section,
  role,
}: {
  section: string;
  role: DemoRole;
}) {
  return <WorkspacePage section={section} role={role} />;
}
