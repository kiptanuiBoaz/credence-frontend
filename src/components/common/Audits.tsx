"use client";

import { useState } from "react";
import AddRounded from "@mui/icons-material/AddRounded";
import {
  Avatar,
  Alert,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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
  TextField,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";
import { useAudits, useCreateAudit } from "@/hooks/queries/useAudits";
import { useDiscoverCreators } from "@/hooks/queries/useDiscoverCreators";
import { useOrganizations } from "@/hooks/queries/useOrganizations";

export function Audits() {
  const auditsQuery = useAudits();
  const audits = auditsQuery.data ?? [];
  const organizations = useOrganizations();
  const creators = useDiscoverCreators({ filters: { sort: "name" } });
  const createAudit = useCreateAudit();
  const [open, setOpen] = useState(false);
  const [organization, setOrganization] = useState("");
  const [creator, setCreator] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [error, setError] = useState("");

  async function submitAudit() {
    if (!organization || !creator || !title.trim() || !sourceUrl.trim()) {
      setError(
        "Choose an organization and creator, then add a title and at least one source URL.",
      );
      return;
    }
    try {
      await createAudit.mutateAsync({
        organization,
        creator,
        title: title.trim(),
        summary: summary.trim(),
        sources: [
          { url: sourceUrl.trim(), captured_at: new Date().toISOString() },
        ],
      });
      setOpen(false);
      setTitle("");
      setSummary("");
      setSourceUrl("");
      setError("");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to create audit.",
      );
    }
  }

  return (
    <>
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
          <Button
            variant="contained"
            size="small"
            startIcon={<AddRounded />}
            disabled={!organizations.data?.length}
            onClick={() => {
              setOrganization(organizations.data?.[0]?.uid ?? "");
              setOpen(true);
            }}
          >
            New audit
          </Button>
        </Stack>
        {auditsQuery.isPending && (
          <CircularProgress size={24} aria-label="Loading audits" />
        )}
        {auditsQuery.error && (
          <Alert severity="error">
            Audit data is unavailable. Try again shortly.
          </Alert>
        )}
        {!auditsQuery.isPending &&
          !auditsQuery.error &&
          audits.length === 0 && (
            <Alert severity="info">
              No audits yet. Start from a creator profile and attach sources
              before submitting findings for review.
            </Alert>
          )}
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table size="small" className="data-table">
            <TableHead>
              <TableRow>
                <TableCell>CREATOR</TableCell>
                <TableCell>DATA COVERAGE</TableCell>
                <TableCell>FINDINGS</TableCell>
                <TableCell>STATUS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {audits.map((audit) => (
                <TableRow key={audit.uid} hover>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar className="table-avatar">
                        {audit.creator_name.slice(0, 1)}
                      </Avatar>
                      <div>
                        <Typography variant="body2" sx={{ fontWeight: 750 }}>
                          {audit.creator_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {audit.title}
                        </Typography>
                      </div>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <LinearProgress
                        variant="determinate"
                        value={Math.min(audit.sources.length * 25, 100)}
                        className="coverage-progress"
                      />
                      <Typography variant="caption">
                        {audit.sources.length} sources
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{audit.findings.length} findings</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={audit.status.replaceAll("_", " ")}
                      className="status-chip"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Start an evidence-backed audit</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            {error && <Alert severity="error">{error}</Alert>}
            <Select
              value={organization}
              onChange={(event) => setOrganization(event.target.value)}
              displayEmpty
              fullWidth
            >
              {(organizations.data ?? []).map((item) => (
                <MenuItem key={item.uid} value={item.uid}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
            <Select
              value={creator}
              onChange={(event) => setCreator(event.target.value)}
              displayEmpty
              fullWidth
            >
              <MenuItem value="" disabled>
                Select creator
              </MenuItem>
              {(creators.data ?? []).map((item) => (
                <MenuItem key={item.uid} value={item.uid}>
                  {item.display_name}
                </MenuItem>
              ))}
            </Select>
            <TextField
              label="Audit title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              fullWidth
            />
            <TextField
              label="Summary and scope"
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              multiline
              minRows={3}
              fullWidth
            />
            <TextField
              label="Evidence source URL"
              value={sourceUrl}
              onChange={(event) => setSourceUrl(event.target.value)}
              type="url"
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={submitAudit}
            disabled={createAudit.isPending}
          >
            Create audit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
