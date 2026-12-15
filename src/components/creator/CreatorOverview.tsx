"use client";

import {
  Avatar,
  Box,
  Button,
  Chip,
  Paper,
  Typography,
  Alert,
} from "@mui/material";
import { Metric } from "@/components/common/Metric";
import { Stack } from "@/components/common/Stack";
import { useDemoSession } from "@/components/WorkspaceGuard";
import { useCreatorProfile } from "@/hooks/queries/useCreatorProfile";
import { useSocialAccounts } from "@/hooks/queries/useSocialAccounts";

function formatAudience(value = 0) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

export function CreatorOverview() {
  const session = useDemoSession();
  const profileQuery = useCreatorProfile();
  const accountsQuery = useSocialAccounts();
  const profile = profileQuery.data;
  const accounts = accountsQuery.data ?? [];

  const name = profile?.display_name ?? session?.name ?? "Creator";
  const connectedCount = accounts.length;
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <>
      {(profileQuery.error || accountsQuery.error) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Creator data could not be loaded. Check your API connection and
          refresh.
        </Alert>
      )}
      <Paper variant="outlined" className="creator-welcome">
        <Avatar className="creator-avatar large" sx={{ bgcolor: "#d5e6d8" }}>
          {initials}
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {[profile?.niche, profile?.location].filter(Boolean).join(" · ") ||
              "Set up your creator profile"}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Chip size="small" label="Creator profile" className="niche-chip" />
            <Chip
              size="small"
              label={`${connectedCount} accounts connected`}
              className="niche-chip"
            />
          </Stack>
        </Box>
        <Button variant="outlined" href="/workspace/profile">
          Manage profile
        </Button>
      </Paper>
      <Box className="metric-grid">
        <Metric
          label="Combined audience"
          value={formatAudience(profile?.audience_size)}
          delta="Creator-reported audience · update your profile"
          icon="◎"
          tone="mint"
        />
        <Metric
          label="Estimated reach"
          value={formatAudience(profile?.estimated_reach)}
          delta="Creator-reported reach · update your profile"
          icon="↗"
          tone="amber"
        />
        <Metric
          label="Connected accounts"
          value={String(connectedCount)}
          delta="Manage your linked social handles"
          icon="◷"
          tone="blue"
        />
      </Box>
      <Paper variant="outlined" className="surface-panel">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1.5 }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Connected accounts
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Demo handles saved in this browser
            </Typography>
          </Box>
          <Button size="small" href="/workspace/connected-accounts">
            Manage accounts
          </Button>
        </Stack>
        {accounts.length ? (
          <Stack spacing={1}>
            {accounts.map((account) => (
              <Stack
                key={account.platform}
                direction="row"
                justifyContent="space-between"
                className="account-row"
              >
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  {account.platform === "x"
                    ? "X"
                    : account.platform[0].toUpperCase() +
                      account.platform.slice(1)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {account.handle}
                </Typography>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Typography variant="body2" color="text.secondary">
            No accounts connected yet. Connect a social profile to get started.
          </Typography>
        )}
      </Paper>
    </>
  );
}
