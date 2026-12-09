"use client";

import MoreHorizRounded from "@mui/icons-material/MoreHorizRounded";
import {
  Box,
  Chip,
  IconButton,
  LinearProgress,
  Paper,
  Typography,
} from "@mui/material";
import { campaigns } from "@/components/common/mock-data";
import { Metric } from "@/components/common/metric";
import { Stack } from "@/components/flex-stack";

export function Campaigns() {
  return (
    <>
      <Box className="metric-grid campaign-metrics">
        <Metric
          label="Campaigns in progress"
          value="12"
          delta="Across 5 client workspaces"
          icon="◷"
          tone="mint"
        />
        <Metric
          label="Shortlisted creators"
          value="47"
          delta="Across active campaigns"
          icon="◎"
          tone="amber"
        />
        <Metric
          label="Budget tracked"
          value="$184K"
          delta="Planned campaign spend"
          icon="$"
          tone="blue"
        />
      </Box>
      <Box className="campaign-list">
        {campaigns.map((campaign) => (
          <Paper
            key={campaign.name}
            variant="outlined"
            className="campaign-card"
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              spacing={2}
            >
              <Box>
                <Typography variant="caption" color="text.secondary">
                  {campaign.client}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, mt: 0.2 }}>
                  {campaign.name}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.6 }}
                >
                  {campaign.creators} creators · Updated yesterday
                </Typography>
              </Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip
                  size="small"
                  label={campaign.stage}
                  className="campaign-stage"
                />
                <IconButton
                  size="small"
                  aria-label={`More options for ${campaign.name}`}
                >
                  <MoreHorizRounded />
                </IconButton>
              </Stack>
            </Stack>
            <Stack
              direction="row"
              justifyContent="space-between"
              sx={{ mt: 2.5, mb: 0.7 }}
            >
              <Typography variant="caption" color="text.secondary">
                Campaign progress
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 800 }}>
                {campaign.progress}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={campaign.progress}
              sx={{ "& .MuiLinearProgress-bar": { bgcolor: campaign.color } }}
            />
          </Paper>
        ))}
      </Box>
    </>
  );
}
