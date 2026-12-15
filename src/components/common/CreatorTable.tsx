"use client";

import {
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import { creators } from "@/components/common/mock-data";
import { Stack } from "@/components/common/Stack";

export function CreatorTable({ compact = false }: { compact?: boolean }) {
  return (
    <TableContainer sx={{ overflowX: "auto" }}>
      <Table size="small" className="data-table">
        <TableHead>
          <TableRow>
            <TableCell>CREATOR</TableCell>
            <TableCell>NICHE</TableCell>
            <TableCell>LOCATION</TableCell>
            <TableCell align="right">AUDIENCE</TableCell>
            <TableCell align="right">ENGAGEMENT</TableCell>
            {!compact && <TableCell>DATA</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {creators.slice(0, compact ? 3 : 4).map((creator) => (
            <TableRow key={creator.handle} hover>
              <TableCell>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Avatar
                    className="table-avatar"
                    sx={{ bgcolor: creator.color }}
                  >
                    {creator.initials}
                  </Avatar>
                  <div>
                    <Typography variant="body2" sx={{ fontWeight: 750 }}>
                      {creator.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {creator.handle}
                    </Typography>
                  </div>
                </Stack>
              </TableCell>
              <TableCell>{creator.niche}</TableCell>
              <TableCell>{creator.location}</TableCell>
              <TableCell align="right">{creator.followers}</TableCell>
              <TableCell align="right">{creator.engagement}</TableCell>
              {!compact && (
                <TableCell>
                  <Chip
                    size="small"
                    label={`${creator.confidence}% confidence`}
                    className="confidence-chip"
                  />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
