"use client";

import AddRounded from "@mui/icons-material/AddRounded";
import CloudDownloadRounded from "@mui/icons-material/CloudDownloadRounded";
import { Box, Button, Typography } from "@mui/material";
import { DemoRole, sectionLabels } from "@/services/demo-auth";
import { Stack } from "@/components/common/Stack";

const sectionTitleMap = new Map<string, string>(Object.entries(sectionLabels));

export function PageHeading({
  section,
  role,
}: {
  section: string;
  role: DemoRole;
}) {
  const isCreator = role === DemoRole.CREATOR;
  const greeting = section === "overview" || section === "creator-overview";
  const title = greeting
    ? isCreator
      ? "Your creator snapshot"
      : "Good morning, Maya"
    : sectionTitleMap.get(section) || "Workspace";
  const subtitles: Record<string, string> = {
    overview: "Your team’s research and creator activity, all in one place.",
    discover:
      "Filter creator-reported audience and reach; values are not independently verified.",
    creators:
      "A shared, evidence-backed view of the creators your team follows.",
    audits: "Review findings with context, provenance, and human oversight.",
    campaigns: "Keep creator partnerships moving from shortlist to wrap-up.",
    reports: "Research summaries prepared for your team and clients.",
    integrations: "Authorized connections and synchronization health.",
    settings: "Manage this workspace’s members, roles, and access.",
    "creator-overview":
      "A clear view of your connected accounts and recent performance.",
    profile:
      "Review and manage the public profile information associated with you.",
    "connected-accounts": "Manage the accounts you have explicitly connected.",
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      justifyContent="space-between"
      sx={{ mb: 3.2, alignItems: { xs: "flex-start", sm: "center" } }}
    >
      <Box>
        <Typography variant="overline" className="page-eyebrow">
          {greeting ? "WEDNESDAY, DECEMBER 9" : "CREDENCE / RESEARCH"}
        </Typography>
        <Typography variant="h4" className="page-title">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.6 }}>
          {subtitles[section] ||
            "Operational visibility for your Credence platform."}
        </Typography>
      </Box>
      {section === "discover" && (
        <Button variant="contained" startIcon={<AddRounded />}>
          New search
        </Button>
      )}
      {section === "audits" && (
        <Button variant="contained" startIcon={<AddRounded />}>
          Start an audit
        </Button>
      )}
      {section === "campaigns" && (
        <Button variant="contained" startIcon={<AddRounded />}>
          New campaign
        </Button>
      )}
      {section === "reports" && (
        <Button variant="outlined" startIcon={<CloudDownloadRounded />}>
          Export reports
        </Button>
      )}
    </Stack>
  );
}
