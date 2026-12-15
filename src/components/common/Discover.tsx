"use client";

import { useState } from "react";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import FilterListRounded from "@mui/icons-material/FilterListRounded";
import LocationOnRounded from "@mui/icons-material/LocationOnRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import { Collapse } from "@mui/material";
import { Alert } from "@mui/material";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { categories } from "@/components/common/mock-data";
import { Stack } from "@/components/common/Stack";
import { useDiscoverCreators } from "@/hooks/queries/useDiscoverCreators";
import { useOrganizations } from "@/hooks/queries/useOrganizations";
import {
  useAddShortlistItem,
  useCreateShortlist,
  useRemoveShortlistItem,
  useShortlists,
} from "@/hooks/queries/useShortlists";
import type { TPublicCreator } from "@/types/api.types";

function formatAudience(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}

function platformLabel(platform: string) {
  return platform === "x" ? "X" : platform[0].toUpperCase() + platform.slice(1);
}

function CreatorCard({
  creator,
  saved,
  onToggle,
}: {
  creator: TPublicCreator;
  saved: boolean;
  onToggle: () => void;
}) {
  return (
    <Paper variant="outlined" className="creator-card">
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
      >
        <Stack
          direction="row"
          spacing={1.4}
          alignItems="center"
          sx={{ minWidth: 0 }}
        >
          <Avatar className="creator-avatar" sx={{ bgcolor: "#d5e6d8" }}>
            {creator.display_name
              .split(/\s+/)
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="caption" color="text.secondary">
              {creator.display_name}
            </Typography>
          </Box>
        </Stack>
        <Tooltip title={saved ? "Remove from shortlist" : "Add to shortlist"}>
          <IconButton
            size="small"
            aria-label={saved ? "Remove from shortlist" : "Add to shortlist"}
            onClick={onToggle}
            className={saved ? "bookmark-button saved" : "bookmark-button"}
          >
            <BookmarkRounded fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
      <Stack
        direction="row"
        spacing={1}
        alignItems="center"
        sx={{ mt: 2, mb: 1.5 }}
      >
        {creator.niche && (
          <Chip size="small" label={creator.niche} className="niche-chip" />
        )}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <LocationOnRounded sx={{ fontSize: 14, mr: 0.3 }} />
          {creator.location || "Location not provided"}
        </Typography>
      </Stack>
      <Divider />
      <Box className="creator-stats">
        <Box>
          <Typography variant="caption" color="text.secondary">
            Audience
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {formatAudience(creator.audience_size)}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Est. reach
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {formatAudience(creator.estimated_reach)}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Accounts
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {creator.platforms.length}
          </Typography>
        </Box>
      </Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 1.5 }}
      >
        <Stack direction="row" spacing={0.6}>
          {creator.platforms.map((platform) => (
            <Typography key={platform} variant="caption" color="text.secondary">
              {platformLabel(platform)}
            </Typography>
          ))}
        </Stack>
        <Button size="small" href="/workspace/creators">
          View profile
        </Button>
      </Stack>
    </Paper>
  );
}

export function Discover() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All creators");
  const [actionError, setActionError] = useState("");
  const organizations = useOrganizations();
  const shortlists = useShortlists();
  const createShortlist = useCreateShortlist();
  const addShortlistItem = useAddShortlistItem();
  const removeShortlistItem = useRemoveShortlistItem();
  const activeShortlist = shortlists.data?.[0];
  const shortlistedItems = activeShortlist?.items ?? [];
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [minimumAudience, setMinimumAudience] = useState("");
  const [maximumAudience, setMaximumAudience] = useState("");
  const [minimumReach, setMinimumReach] = useState("");
  const [maximumReach, setMaximumReach] = useState("");
  const [sort, setSort] = useState<"name" | "audience" | "reach">("name");
  const discovery = useDiscoverCreators({
    filters: {
      query: query || undefined,
      niche: category === "All creators" ? undefined : category,
      min_audience: minimumAudience ? Number(minimumAudience) : undefined,
      max_audience: maximumAudience ? Number(maximumAudience) : undefined,
      min_reach: minimumReach ? Number(minimumReach) : undefined,
      max_reach: maximumReach ? Number(maximumReach) : undefined,
      sort,
    },
  });
  const filtered = discovery.data ?? [];

  async function toggleShortlist(creatorUid: string) {
    setActionError("");
    const existingItem = shortlistedItems.find(
      (item) => item.creator === creatorUid,
    );
    if (existingItem) {
      await removeShortlistItem.mutateAsync(existingItem.uid);
      return;
    }
    const organization = organizations.data?.[0];
    if (!organization) {
      setActionError(
        "Join or create an organization before saving creators to a shortlist.",
      );
      return;
    }
    const targetShortlist =
      activeShortlist ??
      (await createShortlist.mutateAsync({
        organization: organization.uid,
        name: "Research shortlist",
      }));
    await addShortlistItem.mutateAsync({
      shortlist: targetShortlist.uid,
      creator: creatorUid,
    });
  }

  return (
    <>
      <Paper variant="outlined" className="discovery-toolbar">
        <TextField
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try a niche, location, or creator name"
          size="small"
          fullWidth
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRounded sx={{ color: "#7d8b83" }} />
                </InputAdornment>
              ),
            },
            htmlInput: { "aria-label": "Search creators" },
          }}
        />
        <Button
          variant="outlined"
          startIcon={<FilterListRounded />}
          className="filter-button"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          {filtersOpen ? "Hide filters" : "Filters"}
        </Button>
      </Paper>
      <Collapse in={filtersOpen}>
        <Paper variant="outlined" className="discovery-range-filters">
          <TextField
            label="Audience from"
            type="number"
            size="small"
            value={minimumAudience}
            onChange={(event) => setMinimumAudience(event.target.value)}
            slotProps={{
              htmlInput: { min: 0, "aria-label": "Minimum audience" },
            }}
          />
          <TextField
            label="Audience to"
            type="number"
            size="small"
            value={maximumAudience}
            onChange={(event) => setMaximumAudience(event.target.value)}
            slotProps={{
              htmlInput: { min: 0, "aria-label": "Maximum audience" },
            }}
          />
          <TextField
            label="Reach from"
            type="number"
            size="small"
            value={minimumReach}
            onChange={(event) => setMinimumReach(event.target.value)}
            slotProps={{ htmlInput: { min: 0, "aria-label": "Minimum reach" } }}
          />
          <TextField
            label="Reach to"
            type="number"
            size="small"
            value={maximumReach}
            onChange={(event) => setMaximumReach(event.target.value)}
            slotProps={{ htmlInput: { min: 0, "aria-label": "Maximum reach" } }}
          />
        </Paper>
      </Collapse>
      <Stack direction="row" spacing={1} className="category-filters">
        {categories.map((item) => (
          <Chip
            key={item}
            label={item}
            onClick={() => setCategory(item)}
            variant={category === item ? "filled" : "outlined"}
            color={category === item ? "primary" : "default"}
            className="category-chip"
          />
        ))}
      </Stack>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 2.4, mb: 1.5 }}
      >
        <Typography variant="body2" color="text.secondary">
          {discovery.isPending
            ? "Loading creators..."
            : `Showing ${filtered.length} creators · audience and reach in people`}
        </Typography>
        <Select
          size="small"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          aria-label="Sort creators"
          className="sort-select"
        >
          <MenuItem value="name">Creator name</MenuItem>
          <MenuItem value="audience">Audience size</MenuItem>
          <MenuItem value="reach">Estimated reach</MenuItem>
        </Select>
      </Stack>
      <Box className="creator-grid">
        {filtered.map((creator) => (
          <CreatorCard
            key={creator.uid}
            creator={creator}
            saved={shortlistedItems.some(
              (item) => item.creator === creator.uid,
            )}
            onToggle={() => void toggleShortlist(creator.uid)}
          />
        ))}
      </Box>
      {discovery.error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          Creator search is unavailable. Check your connection and try again.
        </Alert>
      )}
      {!discovery.isPending && !discovery.error && filtered.length === 0 && (
        <Alert severity="info" sx={{ mt: 2 }}>
          No creator profiles match these filters yet.
        </Alert>
      )}
      {actionError && (
        <Alert severity="warning" sx={{ mt: 2 }}>
          {actionError}
        </Alert>
      )}
      {shortlistedItems.length > 0 && (
        <Paper variant="outlined" className="shortlist-bar">
          <Stack direction="row" spacing={1} alignItems="center">
            <BookmarkRounded sx={{ fontSize: 18 }} />
            <Typography variant="body2">
              <strong>{shortlistedItems.length} creators</strong> added to your
              shortlist
            </Typography>
          </Stack>
          <Button size="small" variant="contained" href="/workspace/campaigns">
            View shortlist
          </Button>
        </Paper>
      )}
    </>
  );
}
