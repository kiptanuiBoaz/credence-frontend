"use client";

import { useSyncAuthState } from "@/hooks/queries/useAuthState";

export function AuthStateSync() {
  useSyncAuthState();
  return null;
}
