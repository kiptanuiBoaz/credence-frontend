import { Suspense } from "react";
import { WorkspaceGuard } from "@/components/workspace-guard";

export default function WorkspaceLayout({
  children,
}: LayoutProps<"/workspace">) {
  return (
    <Suspense
      fallback={
        <div className="workspace-loading" aria-label="Loading workspace">
          <div className="loading-mark" />
        </div>
      }
    >
      <WorkspaceGuard>{children}</WorkspaceGuard>
    </Suspense>
  );
}
