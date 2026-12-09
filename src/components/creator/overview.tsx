"use client";

import { Avatar, Box, Button, Chip, Paper, Typography } from "@mui/material";
import { CreatorTable } from "@/components/common/creator-table";
import { Metric } from "@/components/common/metric";
import { Stack } from "@/components/flex-stack";

export function CreatorOverview() {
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
            Technology creator · Nairobi, Kenya
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
            <Chip
              size="small"
              label="Profile claimed"
              className="status-chip success"
            />
            <Chip
              size="small"
              label="2 accounts connected"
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
          value="84.2K"
          delta="Across connected accounts"
          icon="◎"
          tone="mint"
        />
        <Metric
          label="Engagement rate"
          value="5.8%"
          delta="Based on available public data"
          icon="↗"
          tone="amber"
        />
        <Metric
          label="Profile views"
          value="1,842"
          delta="Last 30 days"
          icon="◷"
          tone="blue"
        />
      </Box>
      <Paper variant="outlined" className="surface-panel">
        <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
          Account analytics
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Metrics from accounts you authorized · updated Dec 8, 2026
        </Typography>
        <CreatorTable compact />
      </Paper>
    </>
  );
}
