import type { QueryClient } from "@tanstack/react-query";
import { fetchCreatorProfile } from "@/hooks/queries/useCreatorProfile";
import { fetchCurrentUser } from "@/hooks/queries/useCurrentUser";
import { fetchOrganizations } from "@/hooks/queries/useOrganizations";
import { queryKeys } from "@/hooks/queries/query-keys";
import type { TCreatorProfile, TOrganization } from "@/types/api.types";
import {
  DemoRole,
  roleDetails,
  sessionChangeEvent,
  sessionStorageKey,
} from "@/services/demo-auth";

export type TAccountKind = "creator" | "organization";

type TCompleteAuthOptions = {
  accountKind: TAccountKind;
  organizationName?: string;
  flow: "signup" | "signin";
  creator?: Pick<TCreatorProfile, "display_name" | "niche" | "location" | "audience_size" | "estimated_reach">;
};

type TCompleteAuthActions = {
  createOrganization: (name: string) => Promise<TOrganization>;
  updateCreatorProfile: (updates: Partial<TCreatorProfile>) => Promise<TCreatorProfile>;
};

export async function completeWorkspaceAuth(
  queryClient: QueryClient,
  options: TCompleteAuthOptions,
  actions: TCompleteAuthActions,
) {
  queryClient.removeQueries({ queryKey: queryKeys.currentUser });
  const user = await queryClient.fetchQuery({
    queryKey: queryKeys.currentUser,
    queryFn: fetchCurrentUser,
    staleTime: 0,
  });

  let name = user.username || user.email;
  let organization = "Independent creator";
  let role = DemoRole.CREATOR;

  if (options.accountKind === "organization") {
    const organizations = await queryClient.fetchQuery({
      queryKey: queryKeys.organizations,
      queryFn: fetchOrganizations,
      staleTime: 0,
    });
    let activeOrganization = organizations[0];
    if (options.flow === "signup" || (!activeOrganization && options.organizationName)) {
      const requestedName = options.organizationName?.trim();
      if (!requestedName) throw new Error("Enter an organization name to continue.");
      activeOrganization = await actions.createOrganization(requestedName);
    }
    if (!activeOrganization) {
      throw new Error("No organization is linked to this account. Create one during sign up.");
    }
    organization = activeOrganization.name;
    role = activeOrganization.role === "administrator"
      ? DemoRole.ORGANIZATION_OWNER
      : DemoRole.RESEARCH_ANALYST;
  } else {
    const profile = await queryClient.fetchQuery({
      queryKey: queryKeys.creatorProfile,
      queryFn: fetchCreatorProfile,
      staleTime: 0,
    });
    if (options.flow === "signup" && options.creator) {
      const updatedProfile = await actions.updateCreatorProfile(options.creator);
      name = updatedProfile.display_name;
    } else {
      name = profile.display_name || name;
    }
  }

  window.localStorage.setItem(
    sessionStorageKey,
    JSON.stringify({ name, email: user.email, role, organization }),
  );
  window.dispatchEvent(new Event(sessionChangeEvent));
  return roleDetails[role].home;
}