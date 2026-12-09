"use client";

import { useState } from "react";
import BookmarkRounded from "@mui/icons-material/BookmarkRounded";
import FilterListRounded from "@mui/icons-material/FilterListRounded";
import LocationOnRounded from "@mui/icons-material/LocationOnRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";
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
import { creators, categories } from "@/components/common/mock-data";
import { Stack } from "@/components/flex-stack";

function CreatorCard({
  creator,
  saved,
  onToggle,
}: {
  creator: (typeof creators)[number];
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
          <Avatar className="creator-avatar" sx={{ bgcolor: creator.color }}>
            {creator.initials}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Typography variant="subtitle2" noWrap sx={{ fontWeight: 800 }}>
                {creator.name}
              </Typography>
              {creator.verified && (
                <VerifiedRounded sx={{ fontSize: 15, color: "#33815f" }} />
              )}
            </Stack>
            <Typography variant="caption" color="text.secondary">
              {creator.handle}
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
        <Chip size="small" label={creator.niche} className="niche-chip" />
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "flex", alignItems: "center" }}
        >
          <LocationOnRounded sx={{ fontSize: 14, mr: 0.3 }} />
          {creator.location}
        </Typography>
      </Stack>
      <Divider />
      <Box className="creator-stats">
        <Box>
          <Typography variant="caption" color="text.secondary">
            Audience
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {creator.followers}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Engagement
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {creator.engagement}
          </Typography>
        </Box>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Data confidence
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            {creator.confidence}%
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
              {platform}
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
  const [shortlist, setShortlist] = useState<string[]>([]);
  const filtered = creators.filter((creator) => {
    const matchesText =
      `${creator.name} ${creator.handle} ${creator.niche} ${creator.location}`
        .toLowerCase()
        .includes(query.toLowerCase());
    const matchesCategory =
      category === "All creators" || creator.niche === category;
    return matchesText && matchesCategory;
  });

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
        >
          Filters
        </Button>
      </Paper>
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
          Showing {filtered.length} creators · Kenya · any audience size
        </Typography>
        <Select
          size="small"
          defaultValue="relevance"
          aria-label="Sort creators"
          className="sort-select"
        >
          <MenuItem value="relevance">Best match</MenuItem>
          <MenuItem value="engagement">Engagement</MenuItem>
          <MenuItem value="audience">Audience size</MenuItem>
        </Select>
      </Stack>
      <Box className="creator-grid">
        {filtered.map((creator) => (
          <CreatorCard
            key={creator.handle}
            creator={creator}
            saved={shortlist.includes(creator.handle)}
            onToggle={() =>
              setShortlist((current) =>
                current.includes(creator.handle)
                  ? current.filter((handle) => handle !== creator.handle)
                  : [...current, creator.handle],
              )
            }
          />
        ))}
      </Box>
      {shortlist.length > 0 && (
        <Paper variant="outlined" className="shortlist-bar">
          <Stack direction="row" spacing={1} alignItems="center">
            <BookmarkRounded sx={{ fontSize: 18 }} />
            <Typography variant="body2">
              <strong>{shortlist.length} creators</strong> added to your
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
