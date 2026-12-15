"use client";

import AddRounded from "@mui/icons-material/AddRounded";
import CloudDownloadRounded from "@mui/icons-material/CloudDownloadRounded";
import {
  Button,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";

const reports = [
  {
    title: "Q4 Creator Landscape · Kenya",
    kind: "Influencer intelligence",
    date: "Dec 08, 2026",
    owner: "Maya Kamau",
    status: "Ready",
  },
  {
    title: "Digital Skills Campaign Shortlist",
    kind: "Creator comparison",
    date: "Dec 04, 2026",
    owner: "Joel Mutua",
    status: "Ready",
  },
  {
    title: "Nia Wanjiku · Due diligence",
    kind: "Evidence-backed audit",
    date: "Dec 02, 2026",
    owner: "Maya Kamau",
    status: "Review required",
  },
];

export function Reports() {
  return (
    <Paper variant="outlined" className="surface-panel table-panel">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1.4 }}
      >
        <div>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Recent reports
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Exports include source references and data coverage.
          </Typography>
        </div>
        <Button variant="contained" startIcon={<AddRounded />}>
          Create report
        </Button>
      </Stack>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" className="data-table">
          <TableHead>
            <TableRow>
              <TableCell>REPORT</TableCell>
              <TableCell>TYPE</TableCell>
              <TableCell>UPDATED</TableCell>
              <TableCell>OWNER</TableCell>
              <TableCell>STATUS</TableCell>
              <TableCell align="right">EXPORT</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reports.map((report) => (
              <TableRow key={report.title} hover>
                <TableCell>
                  <Typography variant="body2" sx={{ fontWeight: 750 }}>
                    {report.title}
                  </Typography>
                </TableCell>
                <TableCell>{report.kind}</TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>{report.owner}</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={report.status}
                    className={
                      report.status === "Ready"
                        ? "status-chip success"
                        : "status-chip warning"
                    }
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Export PDF">
                    <IconButton
                      size="small"
                      aria-label={`Export ${report.title}`}
                    >
                      <CloudDownloadRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
