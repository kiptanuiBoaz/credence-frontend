"use client";

import AddRounded from "@mui/icons-material/AddRounded";
import { Alert, Avatar, Box, Button, Paper, Typography } from "@mui/material";
import { Stack } from "@/components/flex-stack";

export function CreatorProfile({ section }: { section: string }) {
  if (section === "connected-accounts") {
    return (
      <>
        <Alert severity="info">
          These connections use permissions you explicitly grant. Disconnecting
          stops future synchronization.
        </Alert>
        <Box className="integration-grid">
          {["Instagram", "YouTube"].map((platform, index) => (
            <Paper
              key={platform}
              variant="outlined"
              className="integration-card"
            >
              <Avatar
                variant="rounded"
                className={`integration-icon icon-${index}`}
              >
                {platform[0]}
              </Avatar>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 1.8 }}>
                {platform}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Connected · updated {index ? "Dec 8" : "18 minutes ago"}
              </Typography>
              <Button variant="outlined" size="small" sx={{ mt: 2 }}>
                Disconnect
              </Button>
            </Paper>
          ))}
        </Box>
        <Button variant="contained" startIcon={<AddRounded />} sx={{ mt: 2 }}>
          Connect another account
        </Button>
      </>
    );
  }
  return (
    <>
      <Paper variant="outlined" className="creator-welcome">
        <Avatar className="creator-avatar large" sx={{ bgcolor: "#d5e6d8" }}>
          NW
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Nia Wanjiku
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Public profile · Last updated December 8, 2026
          </Typography>
        </Box>
        <Button variant="outlined">Request a correction</Button>
      </Paper>
      <Box className="profile-detail-grid">
        {[
          ["Primary topics", "AI · Software development · Career growth"],
          ["Creator location", "Nairobi, Kenya · Self-reported"],
          ["Profile status", "Claimed and verified"],
          ["Data coverage", "2 connected accounts · 90 days available"],
        ].map(([label, value]) => (
          <Paper variant="outlined" key={label} className="surface-panel">
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 750, mt: 0.7 }}>
              {value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </>
  );
}
