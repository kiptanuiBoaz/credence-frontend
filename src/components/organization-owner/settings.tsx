"use client";

import AddRounded from "@mui/icons-material/AddRounded";
import MoreHorizRounded from "@mui/icons-material/MoreHorizRounded";
import {
  Avatar,
  Box,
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
  Typography,
} from "@mui/material";
import { Stack } from "@/components/flex-stack";

export function Settings() {
  const members = [
    ["Maya Kamau", "Organization Owner", "maya@northstar.agency", "Active"],
    ["Joel Mutua", "Research Analyst", "joel@northstar.agency", "Active"],
    ["Leah Njeri", "Campaign Manager", "leah@northstar.agency", "Active"],
    ["Sam Otieno", "Influencer Auditor", "sam@northstar.agency", "Invited"],
  ];
  return (
    <>
      <Paper variant="outlined" className="surface-panel table-panel">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1.4 }}
        >
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
              Members &amp; roles
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Access is scoped to the role and assigned workspace.
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddRounded />}>
            Invite member
          </Button>
        </Stack>
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table size="small" className="data-table">
            <TableHead>
              <TableRow>
                <TableCell>MEMBER</TableCell>
                <TableCell>ROLE</TableCell>
                <TableCell>STATUS</TableCell>
                <TableCell align="right">ACTIONS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {members.map(([name, role, email, status]) => (
                <TableRow key={email}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar className="table-avatar">
                        {name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 750 }}>
                          {name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{role}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={status}
                      className={
                        status === "Active"
                          ? "status-chip success"
                          : "status-chip neutral"
                      }
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      aria-label={`More options for ${name}`}
                    >
                      <MoreHorizRounded />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Paper variant="outlined" className="surface-panel role-note">
        <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 0.5 }}>
          Role access preview
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Organization roles can be combined in production. This demo shows one
          role at a time; it does not persist changes to permissions.
        </Typography>
      </Paper>
    </>
  );
}
