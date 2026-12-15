"use client";

import { useState } from "react";
import SearchRounded from "@mui/icons-material/SearchRounded";
import {
  Alert,
  Box,
  InputAdornment,
  Paper,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { DemoRole } from "@/services/demo-auth";
import { Stack } from "@/components/common/Stack";
import { PageHeading } from "@/components/common/PageHeading";
import { CreatorTable } from "@/components/common/CreatorTable";
import { Settings } from "@/components/organization-owner/Settings";
import { PlatformOverview } from "@/components/platform-admin/PlatformOverview";
import { AdminList as PlatformAdminList } from "@/components/platform-admin/AdminList";
import { CreatorOverview } from "@/components/creator/CreatorOverview";
import { CreatorProfile as CreatorProfileSection } from "@/components/creator/CreatorProfile";
import { Audits as AuditSection } from "@/components/common/Audits";
import { Campaigns as CampaignSection } from "@/components/common/Campaigns";
import { Reports as ReportsSection } from "@/components/common/Reports";
import { Integrations as IntegrationsSection } from "@/components/common/Integrations";
import { Discover as DiscoverSection } from "@/components/common/Discover";
import { OrganizationOverview } from "@/components/common/OrganizationOverview";

function Overview({ role }: { role: DemoRole }) {
  if (role === DemoRole.PLATFORM_ADMIN) return <PlatformOverview />;
  if (role === DemoRole.CREATOR) return <CreatorOverview />;
  return <OrganizationOverview />;
}

function Discover() {
  return <DiscoverSection />;
}

function Audits() {
  return <AuditSection />;
}

function Campaigns() {
  return <CampaignSection />;
}

function Reports() {
  return <ReportsSection />;
}

function Integrations() {
  return <IntegrationsSection />;
}

function AdminList({ section }: { section: string }) {
  return <PlatformAdminList section={section} />;
}

function CreatorProfile({ section }: { section: string }) {
  return <CreatorProfileSection section={section} />;
}

export function WorkspacePage({
  section,
  role,
}: {
  section: string;
  role: DemoRole;
}) {
  const [toastOpen, setToastOpen] = useState(false);
  const content = () => {
    if (section === "overview") return <Overview role={role} />;
    if (section === "creator-overview") return <CreatorOverview />;
    if (section === "discover") return <Discover />;
    if (section === "creators")
      return (
        <Paper variant="outlined" className="surface-panel table-panel">
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1.3 }}
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Creator database
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Verified data and estimates are labeled separately.
              </Typography>
            </Box>
            <TextField
              size="small"
              placeholder="Search creators"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRounded sx={{ fontSize: 18 }} />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Stack>
          <CreatorTable />
        </Paper>
      );
    if (section === "audits") return <Audits />;
    if (section === "campaigns") return <Campaigns />;
    if (section === "reports") return <Reports />;
    if (section === "integrations") return <Integrations />;
    if (section === "settings") return <Settings />;
    if (section === "profile" || section === "connected-accounts")
      return <CreatorProfile section={section} />;
    return <AdminList section={section} />;
  };

  return (
    <Box className="workspace-page">
      <PageHeading section={section} role={role} />
      {content()}
      <Snackbar
        open={toastOpen}
        autoHideDuration={2600}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setToastOpen(false)}
        >
          Action recorded in this demo session.
        </Alert>
      </Snackbar>
    </Box>
  );
}
