"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import BusinessRounded from "@mui/icons-material/BusinessRounded";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";
import { useOnboarding } from "@/hooks/queries/useOnboarding";
import { useCreateOrganization } from "@/hooks/queries/useCreateOrganization";
import { useUpdateCreatorProfile } from "@/hooks/queries/useUpdateCreatorProfile";
import {
  completeWorkspaceAuth,
  type TAccountKind,
} from "@/services/complete-auth";

export default function OnboardingPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutation: saveIntent } = useOnboarding();
  const createOrganization = useCreateOrganization();
  const updateCreatorProfile = useUpdateCreatorProfile();
  const [intent, setIntent] = useState<TAccountKind | null>(null);
  const [organizationName, setOrganizationName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [niche, setNiche] = useState("");
  const [location, setLocation] = useState("");
  const [audience, setAudience] = useState("");
  const [reach, setReach] = useState("");
  const [error, setError] = useState("");

  async function finishOnboarding(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!intent) {
      setError(
        "Choose the workspace that best describes how you will use Credence.",
      );
      return;
    }
    if (intent === "organization" && !organizationName.trim()) {
      setError("Enter your organization name.");
      return;
    }
    if (intent === "creator" && !displayName.trim()) {
      setError("Enter your public creator name.");
      return;
    }
    setError("");
    try {
      await saveIntent.mutateAsync(intent);
      const home = await completeWorkspaceAuth(
        queryClient,
        {
          flow: "signup",
          accountKind: intent,
          organizationName: organizationName.trim(),
          creator:
            intent === "creator"
              ? {
                  display_name: displayName.trim(),
                  niche: niche.trim(),
                  location: location.trim(),
                  audience_size: Number(audience || 0),
                  estimated_reach: Number(reach || 0),
                }
              : undefined,
        },
        {
          createOrganization: createOrganization.mutateAsync,
          updateCreatorProfile: updateCreatorProfile.mutateAsync,
        },
      );
      router.replace(`/workspace/${home}`);
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to finish setup.",
      );
    }
  }

  return (
    <Box component="main" className="signin-page">
      <Container
        maxWidth="sm"
        sx={{ minHeight: "100vh", py: { xs: 3, md: 6 } }}
      >
        <Paper component="section" elevation={0} className="signin-panel">
          <Typography
            variant="overline"
            color="primary.main"
            sx={{ fontWeight: 800 }}
          >
            STEP 3 OF 3
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
            Set up your workspace
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, mb: 3 }}
          >
            Choose the starting role you need today. Your permissions will match
            the workspace resources you create or join.
          </Typography>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          <Box component="form" onSubmit={finishOnboarding}>
            <Stack spacing={2.2}>
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={intent}
                onChange={(_, value: TAccountKind | null) => setIntent(value)}
                aria-label="Workspace type"
              >
                <ToggleButton value="organization">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <BusinessRounded />
                    <span>Organization</span>
                  </Stack>
                </ToggleButton>
                <ToggleButton value="creator">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CampaignRounded />
                    <span>Creator</span>
                  </Stack>
                </ToggleButton>
              </ToggleButtonGroup>
              {intent === "organization" && (
                <TextField
                  label="Organization name"
                  value={organizationName}
                  onChange={(event) => setOrganizationName(event.target.value)}
                  autoComplete="organization"
                  fullWidth
                  required
                />
              )}
              {intent === "creator" && (
                <>
                  <TextField
                    label="Public creator name"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    fullWidth
                    required
                  />
                  <TextField
                    label="Primary niche"
                    value={niche}
                    onChange={(event) => setNiche(event.target.value)}
                    fullWidth
                  />
                  <TextField
                    label="Location"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    fullWidth
                  />
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                      label="Audience size"
                      type="number"
                      value={audience}
                      onChange={(event) => setAudience(event.target.value)}
                      fullWidth
                    />
                    <TextField
                      label="Estimated reach"
                      type="number"
                      value={reach}
                      onChange={(event) => setReach(event.target.value)}
                      fullWidth
                    />
                  </Stack>
                </>
              )}
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={
                  saveIntent.isPending ||
                  createOrganization.isPending ||
                  updateCreatorProfile.isPending
                }
              >
                Open workspace
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
