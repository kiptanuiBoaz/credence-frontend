"use client";

import { useState } from "react";
import AddRounded from "@mui/icons-material/AddRounded";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Select,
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
import { useOrganizations } from "@/hooks/queries/useOrganizations";
import {
  useInviteOrganizationMember,
  useOrganizationInvitations,
  useOrganizationMembers,
} from "@/hooks/queries/useOrganizationMembers";

export function Settings() {
  const organizations = useOrganizations();
  const organization = organizations.data?.[0];
  const organizationUid = organization?.uid ?? "";
  const members = useOrganizationMembers({ organization: organizationUid });
  const invitations = useOrganizationInvitations({
    organization: organizationUid,
  });
  const invite = useInviteOrganizationMember(organizationUid);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"administrator" | "member">("member");
  const [error, setError] = useState("");

  async function sendInvitation() {
    if (!email.trim()) {
      setError("Enter the member's email address.");
      return;
    }
    try {
      await invite.mutateAsync({ email: email.trim(), role });
      setInviteOpen(false);
      setEmail("");
      setError("");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to send invitation.",
      );
    }
  }

  return (
    <>
      {organization?.role !== "administrator" && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Member management requires organization administrator access.
        </Alert>
      )}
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
              Access is scoped to this organization.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            disabled={organization?.role !== "administrator"}
            onClick={() => setInviteOpen(true)}
          >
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
              </TableRow>
            </TableHead>
            <TableBody>
              {(members.data ?? []).map((member) => (
                <TableRow key={member.uid}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar className="table-avatar">
                        {member.name.slice(0, 1)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 750 }}>
                          {member.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {member.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    {member.role === "administrator"
                      ? "Administrator"
                      : "Member"}
                  </TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label="Active"
                      className="status-chip success"
                    />
                  </TableCell>
                </TableRow>
              ))}
              {(invitations.data ?? [])
                .filter((item) => !item.accepted_at && !item.is_expired)
                .map((item) => (
                  <TableRow key={item.uid}>
                    <TableCell>{item.email}</TableCell>
                    <TableCell>{item.role}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label="Invited"
                        className="status-chip neutral"
                      />
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Dialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        fullWidth
        maxWidth="xs"
      >
        <DialogTitle>Invite an organization member</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              label="Email address"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              fullWidth
              autoFocus
            />
            <Select
              value={role}
              onChange={(event) =>
                setRole(event.target.value as "administrator" | "member")
              }
              fullWidth
            >
              <MenuItem value="member">Member</MenuItem>
              <MenuItem value="administrator">Administrator</MenuItem>
            </Select>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInviteOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={sendInvitation}
            disabled={invite.isPending}
          >
            Send invitation
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
