"use client";

import { useState } from "react";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";

export function Integrations() {
  const [connected, setConnected] = useState(["Instagram", "YouTube"]);
  const services = [
    "Instagram",
    "YouTube",
    "TikTok",
    "X",
    "RSS sources",
    "LinkedIn",
  ];
  return (
    <>
      <Alert severity="info" icon={<CheckCircleRounded />}>
        Only authorized integrations are shown. Data availability depends on
        each platform’s API permissions.
      </Alert>
      <Box className="integration-grid">
        {services.map((service, index) => {
          const isConnected = connected.includes(service);
          return (
            <Paper
              variant="outlined"
              key={service}
              className="integration-card"
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="flex-start"
              >
                <Avatar
                  variant="rounded"
                  className={`integration-icon icon-${index}`}
                >
                  {service.slice(0, 1)}
                </Avatar>
                <Chip
                  size="small"
                  label={isConnected ? "Connected" : "Not connected"}
                  className={
                    isConnected ? "status-chip success" : "status-chip neutral"
                  }
                />
              </Stack>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mt: 1.8 }}>
                {service}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {isConnected
                  ? "Last sync 18 minutes ago"
                  : "Requires organization authorization"}
              </Typography>
              <Button
                size="small"
                variant={isConnected ? "outlined" : "contained"}
                sx={{ mt: 2 }}
                onClick={() =>
                  setConnected((current) =>
                    isConnected
                      ? current.filter((item) => item !== service)
                      : [...current, service],
                  )
                }
              >
                {isConnected ? "Disconnect" : "Connect account"}
              </Button>
            </Paper>
          );
        })}
      </Box>
    </>
  );
}
