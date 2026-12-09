"use client";

import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import {
  Avatar,
  Button,
  Chip,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { audits, creators } from "@/components/common/mock-data";
import { Stack } from "@/components/flex-stack";

export function Audits() {
  return (
    <Paper variant="outlined" className="surface-panel table-panel">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1.5 }}
      >
        <div>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Audit queue
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Findings remain advisory and require human review.
          </Typography>
        </div>
        <Select
          size="small"
          defaultValue="all"
          aria-label="Filter audit status"
          className="sort-select"
        >
          <MenuItem value="all">All statuses</MenuItem>
          <MenuItem value="review">In review</MenuItem>
          <MenuItem value="evidence">Evidence needed</MenuItem>
        </Select>
      </Stack>
      <TableContainer sx={{ overflowX: "auto" }}>
        <Table size="small" className="data-table">
          <TableHead>
            <TableRow>
              <TableCell>CREATOR</TableCell>
              <TableCell>DATA COVERAGE</TableCell>
              <TableCell>FINDINGS</TableCell>
              <TableCell>STATUS</TableCell>
              <TableCell align="right">ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {audits.map((audit, index) => (
              <TableRow key={audit.handle || audit.creator} hover>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Avatar
                      className="table-avatar"
                      sx={{ bgcolor: creators[index].color }}
                    >
                      {creators[index].initials}
                    </Avatar>
                    <div>
                      <Typography variant="body2" sx={{ fontWeight: 750 }}>
                        {audit.creator}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {audit.handle}
                      </Typography>
                    </div>
                  </Stack>
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <LinearProgress
                      variant="determinate"
                      value={Number.parseInt(audit.coverage)}
                      className="coverage-progress"
                    />
                    <Typography variant="caption">{audit.coverage}</Typography>
                  </Stack>
                </TableCell>
                <TableCell>{audit.findings}</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={audit.status}
                    className={`status-chip ${audit.tone}`}
                  />
                </TableCell>
                <TableCell align="right">
                  <Button size="small" endIcon={<ArrowOutwardRounded />}>
                    Review
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
