"use client";

import { Box, Paper, Typography } from "@mui/material";
import { Stack } from "@/components/common/Stack";

export function Metric({
  label,
  value,
  delta,
  icon,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  icon: string;
  tone: string;
}) {
  return (
    <Paper variant="outlined" className="metric-card">
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Box className={`metric-icon ${tone}`}>{icon}</Box>
      </Stack>
      <Typography variant="h4" className="metric-value">
        {value}
      </Typography>
      <Typography variant="caption" className="metric-delta">
        {delta}
      </Typography>
    </Paper>
  );
}
