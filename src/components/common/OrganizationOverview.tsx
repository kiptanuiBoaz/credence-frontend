"use client";

import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import MoreHorizRounded from "@mui/icons-material/MoreHorizRounded";
import {
  Box,
  Button,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Typography,
} from "@mui/material";
import { Metric } from "@/components/common/Metric";
import { CreatorTable } from "@/components/common/CreatorTable";
import { activity } from "@/components/common/mock-data";
import { Stack } from "@/components/common/Stack";

export function OrganizationOverview() {
  return (
    <>
      <Box className="metric-grid">
        <Metric
          label="Creators tracked"
          value="1,284"
          delta="↑ 8.4% this month"
          icon="↗"
          tone="mint"
        />
        <Metric
          label="Open audits"
          value="18"
          delta="4 awaiting review"
          icon="◎"
          tone="amber"
        />
        <Metric
          label="Active campaigns"
          value="12"
          delta="3 ending this month"
          icon="◷"
          tone="blue"
        />
        <Metric
          label="Connected sources"
          value="06"
          delta="All sources healthy"
          icon="⌁"
          tone="rose"
        />
      </Box>
      <Box className="overview-grid">
        <Paper variant="outlined" className="surface-panel trend-panel">
          <Stack
            direction="row"
            alignItems="flex-start"
            justifyContent="space-between"
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Research activity
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Creator profiles reviewed · last 30 days
              </Typography>
            </Box>
            <Select
              size="small"
              defaultValue="30d"
              aria-label="Activity range"
              className="chart-select"
            >
              <MenuItem value="7d">7 days</MenuItem>
              <MenuItem value="30d">30 days</MenuItem>
              <MenuItem value="90d">90 days</MenuItem>
            </Select>
          </Stack>
          <Stack
            direction="row"
            alignItems="flex-end"
            spacing={1}
            className="chart-bars"
            aria-label="Creator review trend"
          >
            {[
              36, 44, 37, 58, 49, 66, 54, 72, 64, 82, 70, 92, 75, 100, 84, 94,
              72, 86, 66, 90, 76, 96, 80, 100,
            ].map((height, index) => (
              <Box key={index} className="chart-bar-wrap">
                <Box
                  className={`chart-bar ${index > 17 ? "highlight" : ""}`}
                  sx={{ height: `${height}%` }}
                />
              </Box>
            ))}
          </Stack>
          <Stack
            direction="row"
            justifyContent="space-between"
            className="chart-axis"
          >
            <Typography variant="caption">Nov 10</Typography>
            <Typography variant="caption">Nov 17</Typography>
            <Typography variant="caption">Nov 24</Typography>
            <Typography variant="caption">Dec 9</Typography>
          </Stack>
        </Paper>
        <Paper variant="outlined" className="surface-panel activity-panel">
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mb: 1.8 }}
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Recent activity
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Across your workspace
              </Typography>
            </Box>
            <IconButton size="small" aria-label="More activity options">
              <MoreHorizRounded />
            </IconButton>
          </Stack>
          <Stack divider={<Divider flexItem />}>
            {activity.map((item) => (
              <Stack
                key={item.title}
                direction="row"
                spacing={1.3}
                sx={{ py: 1.5 }}
              >
                <Box className={`activity-dot ${item.tone}`} />
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 750 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item.detail}
                  </Typography>
                </Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {item.time}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>
      <Paper variant="outlined" className="surface-panel table-panel">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1.4 }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Creators to review
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Recently added to your research list
            </Typography>
          </Box>
          <Button
            size="small"
            href="/workspace/discover"
            endIcon={<ArrowOutwardRounded />}
          >
            Discover creators
          </Button>
        </Stack>
        <CreatorTable compact />
      </Paper>
    </>
  );
}
