"use client";

import SearchRounded from "@mui/icons-material/SearchRounded";
import {
  Box,
  Chip,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";

export function AdminList({ section }: { section: string }) {
  const entries: Record<
    string,
    { heading: string; description: string; rows: string[][] }
  > = {
    organizations: {
      heading: "Registered organizations",
      description: "Tenant status and subscription overview.",
      rows: [
        ["Northstar Agency", "Agency", "Growth", "Active"],
        ["Fieldwork Foods", "Brand", "Scale", "Active"],
        ["Goodwell Bank", "Financial services", "Growth", "Active"],
      ],
    },
    "platform-users": {
      heading: "Platform accounts",
      description: "Searchable user directory with restricted personal data.",
      rows: [
        ["Maya Kamau", "maya@northstar.agency", "Organization Owner", "Active"],
        ["Joel Mutua", "joel@northstar.agency", "Research Analyst", "Active"],
        ["Nia Wanjiku", "nia@creator.example", "Creator", "Verified"],
      ],
    },
    "data-ops": {
      heading: "Ingestion pipelines",
      description: "Pipeline runs, data freshness, and source provenance.",
      rows: [
        ["Instagram sync", "Northstar Agency", "2 min ago", "Healthy"],
        ["YouTube sync", "Northstar Agency", "18 min ago", "Healthy"],
        ["TikTok sync", "Fieldwork Foods", "4 hours ago", "Retrying"],
      ],
    },
    "ai-review": {
      heading: "AI findings for review",
      description:
        "Low-confidence or consequential outputs remain pending until a reviewer acts.",
      rows: [
        [
          "Sentiment classification",
          "Kiswahili · 0.61 confidence",
          "Nia Wanjiku audit",
          "Pending",
        ],
        [
          "Brand suitability finding",
          "Context review required",
          "Campaign Q1 Digital Skills",
          "Pending",
        ],
        [
          "Topic classification",
          "Sheng · sample limited",
          "Public conversation feed",
          "Assigned",
        ],
      ],
    },
    compliance: {
      heading: "Data requests & provenance",
      description: "Tracked privacy requests and source authorization records.",
      rows: [
        [
          "Access request · CR-2084",
          "Identity verified",
          "Due Dec 11, 2026",
          "In progress",
        ],
        [
          "Deletion request · CR-2079",
          "2 data categories",
          "Due Dec 15, 2026",
          "Assigned",
        ],
        [
          "Source license review",
          "Public RSS source",
          "Updated Dec 6, 2026",
          "Complete",
        ],
      ],
    },
    support: {
      heading: "Customer support queue",
      description:
        "Account context access is logged and requires authorization.",
      rows: [
        ["#CS-1842 · Sync delay", "Northstar Agency", "High", "Open"],
        ["#CS-1838 · Login help", "Fieldwork Foods", "Normal", "Assigned"],
        ["#CS-1834 · Data correction", "Nia Wanjiku", "Normal", "Waiting"],
      ],
    },
  };
  const config = entries[section];
  if (!config) return null;

  return (
    <Paper variant="outlined" className="surface-panel table-panel">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1.5 }}
      >
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            {config.heading}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {config.description}
          </Typography>
        </Box>
        <TextField
          size="small"
          placeholder="Search records"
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
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" className="data-table">
          <TableHead>
            <TableRow>
              {["RECORD", "DETAIL", "UPDATED / SCOPE", "STATUS"].map(
                (label) => (
                  <TableCell key={label}>{label}</TableCell>
                ),
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {config.rows.map((row) => (
              <TableRow key={row[0]} hover>
                {row.map((cell, index) => (
                  <TableCell key={cell}>
                    {index === 0 ? (
                      <Typography variant="body2" sx={{ fontWeight: 750 }}>
                        {cell}
                      </Typography>
                    ) : index === 3 ? (
                      <Chip
                        size="small"
                        label={cell}
                        className={
                          cell === "Healthy" ||
                          cell === "Active" ||
                          cell === "Complete" ||
                          cell === "Verified"
                            ? "status-chip success"
                            : "status-chip warning"
                        }
                      />
                    ) : (
                      cell
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
