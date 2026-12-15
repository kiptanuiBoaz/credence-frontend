"use client";

import CompareArrowsRounded from "@mui/icons-material/CompareArrowsRounded";
import {
  Alert,
  Box,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Metric } from "@/components/common/Metric";
import { Stack } from "@/components/common/Stack";
import { useDiscoverCreators } from "@/hooks/queries/useDiscoverCreators";
import { useShortlists } from "@/hooks/queries/useShortlists";

export function Campaigns() {
  const shortlists = useShortlists();
  const creators = useDiscoverCreators({ filters: { sort: "name" } });
  const items = shortlists.data?.[0]?.items ?? [];
  const creatorByUid = new Map(
    (creators.data ?? []).map((creator) => [creator.uid, creator]),
  );

  return (
    <>
      <Box className="metric-grid campaign-metrics">
        <Metric
          label="Shortlists"
          value={String(shortlists.data?.length ?? 0)}
          delta="Organization research lists"
          icon="◷"
          tone="mint"
        />
        <Metric
          label="Creators compared"
          value={String(items.length)}
          delta="From your primary shortlist"
          icon="◎"
          tone="amber"
        />
        <Metric
          label="Data coverage"
          value={
            items.length
              ? `${Math.round((items.reduce((sum, item) => sum + ((creatorByUid.get(item.creator)?.platforms.length ?? 0) > 0 ? 1 : 0), 0) / items.length) * 100)}%`
              : "0%"
          }
          delta="Creators with connected platforms"
          icon="≋"
          tone="blue"
        />
      </Box>
      {shortlists.error && (
        <Alert severity="error">Unable to load organization shortlists.</Alert>
      )}
      {!shortlists.isPending && !items.length && (
        <Alert severity="info">
          Save creators from Discover to build a shortlist and compare audience,
          reach, niche, and connected platforms.
        </Alert>
      )}
      {items.length > 0 && (
        <Paper variant="outlined" className="surface-panel table-panel">
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{ mb: 1.5 }}
          >
            <CompareArrowsRounded />
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                {shortlists.data?.[0]?.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Metrics are creator-reported until verified provider data is
                connected.
              </Typography>
            </Box>
          </Stack>
          <Table size="small" className="data-table">
            <TableHead>
              <TableRow>
                <TableCell>CREATOR</TableCell>
                <TableCell>NICHE</TableCell>
                <TableCell>AUDIENCE</TableCell>
                <TableCell>REACH</TableCell>
                <TableCell>CONNECTED</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item) => {
                const creator = creatorByUid.get(item.creator);
                return (
                  <TableRow key={item.uid}>
                    <TableCell>
                      <strong>
                        {creator?.display_name ?? item.creator_name}
                      </strong>
                    </TableCell>
                    <TableCell>{creator?.niche || "Not provided"}</TableCell>
                    <TableCell>
                      {creator?.audience_size.toLocaleString() ?? "—"}
                    </TableCell>
                    <TableCell>
                      {creator?.estimated_reach.toLocaleString() ?? "—"}
                    </TableCell>
                    <TableCell>
                      {creator?.platforms.map((platform) => (
                        <Chip
                          key={platform}
                          size="small"
                          label={platform}
                          sx={{ mr: 0.5 }}
                        />
                      ))}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Paper>
      )}
    </>
  );
}
