"use client";

import { Box, LinearProgress, Paper, Typography } from "@mui/material";
import { Metric } from "@/components/common/Metric";
import { Stack } from "@/components/common/Stack";

export function PlatformOverview() {
  return (
    <>
      <Box className="metric-grid">
        <Metric
          label="Organizations"
          value="284"
          delta="12 onboarding this week"
          icon="▤"
          tone="mint"
        />
        <Metric
          label="Active integrations"
          value="1,092"
          delta="97.8% healthy"
          icon="⌁"
          tone="blue"
        />
        <Metric
          label="Ingestion jobs"
          value="98.4%"
          delta="Within expected latency"
          icon="↗"
          tone="amber"
        />
        <Metric
          label="AI review queue"
          value="24"
          delta="6 high priority"
          icon="◎"
          tone="rose"
        />
      </Box>
      <Box className="admin-grid">
        <Paper variant="outlined" className="surface-panel">
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Platform health
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Service status · updated 4 minutes ago
          </Typography>
          {[
            ["Ingestion pipeline", 98, "Operational"],
            ["Search index", 94, "Operational"],
            ["AI inference", 82, "Monitoring"],
          ].map(([label, value, status]) => (
            <Box key={label as string} sx={{ mt: 2 }}>
              <Stack
                direction="row"
                justifyContent="space-between"
                sx={{ mb: 0.6 }}
              >
                <Typography variant="body2">{label}</Typography>
                <Typography variant="caption" color="success.dark">
                  {status}
                </Typography>
              </Stack>
              <LinearProgress variant="determinate" value={Number(value)} />
            </Box>
          ))}
        </Paper>
        <Paper variant="outlined" className="surface-panel">
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Needs attention
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Operational items requiring review
          </Typography>
          <Stack spacing={1.5} sx={{ mt: 2 }}>
            {[
              "3 platform connections need reauthorization",
              "6 AI findings awaiting human review",
              "1 data access request due in 2 days",
            ].map((item) => (
              <Stack key={item} direction="row" spacing={1} alignItems="center">
                <Box className="activity-dot amber" />
                <Typography variant="body2">{item}</Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>
    </>
  );
}
