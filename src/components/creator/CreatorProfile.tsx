"use client";

import { useState, type FormEvent } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  CircularProgress,
  FormControlLabel,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Stack } from "@/components/common/Stack";
import { useConnectSocialAccount } from "@/hooks/queries/useConnectSocialAccount";
import { useCreatorProfile } from "@/hooks/queries/useCreatorProfile";
import {
  useCreatorKyc,
  useSubmitCreatorKyc,
} from "@/hooks/queries/useCreatorKyc";
import { useDisconnectSocialAccount } from "@/hooks/queries/useDisconnectSocialAccount";
import { useSocialAccounts } from "@/hooks/queries/useSocialAccounts";
import { useUpdateCreatorProfile } from "@/hooks/queries/useUpdateCreatorProfile";
import type {
  TCreatorProfile as CreatorProfileData,
  TSocialAccount,
} from "@/types/api.types";

const platforms: { id: TSocialAccount["platform"]; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "x", label: "X" },
];

export function CreatorProfile({ section }: { section: string }) {
  const profileQuery = useCreatorProfile();
  const kycQuery = useCreatorKyc();
  const submitKycMutation = useSubmitCreatorKyc();
  const accountsQuery = useSocialAccounts();
  const updateProfileMutation = useUpdateCreatorProfile();
  const connectAccountMutation = useConnectSocialAccount();
  const disconnectAccountMutation = useDisconnectSocialAccount();
  const [draft, setDraft] = useState<Partial<CreatorProfileData>>({});
  const [connectPlatform, setConnectPlatform] = useState<
    TSocialAccount["platform"] | ""
  >("");
  const [handle, setHandle] = useState("");
  const [kycDraft, setKycDraft] = useState<Record<string, string>>({});
  const [kycConsent, setKycConsent] = useState(false);
  const [kycDocument, setKycDocument] = useState<File | null>(null);
  const currentProfile = { ...profileQuery.data, ...draft };
  const accounts = accountsQuery.data ?? [];

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfileMutation.mutate(draft);
  }

  function connectAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!handle.trim() || !connectPlatform) return;
    connectAccountMutation.mutate(
      { platform: connectPlatform, handle: handle.trim() },
      {
        onSuccess: () => {
          setConnectPlatform("");
          setHandle("");
        },
      },
    );
  }

  function disconnectAccount(uid: string) {
    disconnectAccountMutation.mutate(uid);
  }

  function submitKyc(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData();
    const values = { id_type: "national_id", ...kycDraft };
    Object.entries(values).forEach(([key, value]) => form.append(key, value));
    form.append("consent", String(kycConsent));
    if (kycDocument) form.append("id_document", kycDocument);
    submitKycMutation.mutate(form);
  }

  if (section === "connected-accounts") {
    return (
      <>
        <Alert severity="info" sx={{ mb: 2 }}>
          Account handles are saved to your profile. Live provider authorization
          and audience-data syncing require a separate OAuth connection.
        </Alert>
        {(accountsQuery.error ||
          connectAccountMutation.error ||
          disconnectAccountMutation.error) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Unable to update your connected accounts. Check the API connection
            and try again.
          </Alert>
        )}
        <Box className="integration-grid">
          {platforms.map(({ id, label }, index) => {
            const account = accounts.find(
              (connected) => connected.platform === id,
            );
            return (
              <Paper key={id} variant="outlined" className="integration-card">
                <Avatar
                  variant="rounded"
                  className={`integration-icon icon-${index}`}
                >
                  {label[0]}
                </Avatar>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 800, mt: 1.8 }}
                >
                  {label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {account ? `Connected as ${account.handle}` : "Not connected"}
                </Typography>
                <Button
                  variant={account ? "outlined" : "contained"}
                  size="small"
                  sx={{ mt: 2 }}
                  onClick={() => {
                    if (account) disconnectAccount(account.uid);
                    else setConnectPlatform(id);
                  }}
                >
                  {account ? "Disconnect" : "Connect"}
                </Button>
              </Paper>
            );
          })}
        </Box>
        <Dialog
          open={Boolean(connectPlatform)}
          onClose={() => setConnectPlatform("")}
          fullWidth
          maxWidth="xs"
        >
          <Box component="form" onSubmit={connectAccount}>
            <DialogTitle>
              Connect{" "}
              {platforms.find(({ id }) => id === connectPlatform)?.label}
            </DialogTitle>
            <DialogContent>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Save a public handle. This does not authorize or access a live
                account.
              </Typography>
              <TextField
                autoFocus
                label="Account handle"
                placeholder="@yourhandle"
                value={handle}
                onChange={(event) => setHandle(event.target.value)}
                fullWidth
                required
              />
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button onClick={() => setConnectPlatform("")}>Cancel</Button>
              <Button type="submit" variant="contained">
                Save connection
              </Button>
            </DialogActions>
          </Box>
        </Dialog>
      </>
    );
  }
  if (profileQuery.isPending) {
    return <CircularProgress size={26} aria-label="Loading creator profile" />;
  }
  if (!profileQuery.data) {
    return <Alert severity="error">Unable to load your creator profile.</Alert>;
  }
  return (
    <>
      {(profileQuery.error || updateProfileMutation.error) && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Unable to save your profile. Check the API connection and try again.
        </Alert>
      )}
      <Paper
        component="form"
        onSubmit={submitProfile}
        variant="outlined"
        className="surface-panel"
      >
        <Stack spacing={2}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
            Public creator profile
          </Typography>
          <TextField
            label="Display name"
            value={currentProfile.display_name ?? ""}
            onChange={(event) =>
              setDraft({ ...draft, display_name: event.target.value })
            }
            required
          />
          <TextField
            label="Primary niche"
            value={currentProfile.niche ?? ""}
            onChange={(event) =>
              setDraft({ ...draft, niche: event.target.value })
            }
            placeholder="Technology, food, wellness..."
          />
          <TextField
            label="Location"
            value={currentProfile.location ?? ""}
            onChange={(event) =>
              setDraft({ ...draft, location: event.target.value })
            }
            placeholder="City, country"
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Audience size"
              type="number"
              value={currentProfile.audience_size ?? 0}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  audience_size: Number(event.target.value),
                })
              }
              slotProps={{ htmlInput: { min: 0 } }}
              fullWidth
            />
            <TextField
              label="Estimated reach"
              type="number"
              value={currentProfile.estimated_reach ?? 0}
              onChange={(event) =>
                setDraft({
                  ...draft,
                  estimated_reach: Number(event.target.value),
                })
              }
              slotProps={{ htmlInput: { min: 0 } }}
              fullWidth
            />
          </Stack>
          <Button
            type="submit"
            variant="contained"
            disabled={updateProfileMutation.isPending}
            sx={{ alignSelf: "flex-start" }}
          >
            Save profile
          </Button>
        </Stack>
      </Paper>
      <Paper
        component="form"
        onSubmit={submitKyc}
        variant="outlined"
        className="surface-panel"
        sx={{ mt: 2 }}
      >
        <Stack spacing={2}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                Identity verification
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Private KYC information is visible only to authorized reviewers.
              </Typography>
            </Box>
            <Chip
              label={
                kycQuery.data?.status?.replaceAll("_", " ") ?? "not started"
              }
            />
          </Stack>
          {kycQuery.data?.review_note && (
            <Alert severity="warning">{kycQuery.data.review_note}</Alert>
          )}
          {submitKycMutation.error && (
            <Alert severity="error">
              Unable to submit identity information. Review the required fields
              and try again.
            </Alert>
          )}
          <TextField
            label="Legal name"
            defaultValue={kycQuery.data?.legal_name ?? ""}
            onChange={(event) =>
              setKycDraft({ ...kycDraft, legal_name: event.target.value })
            }
            required
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="Date of birth"
              type="date"
              defaultValue={kycQuery.data?.date_of_birth ?? ""}
              slotProps={{ inputLabel: { shrink: true } }}
              onChange={(event) =>
                setKycDraft({ ...kycDraft, date_of_birth: event.target.value })
              }
              required
              fullWidth
            />
            <TextField
              label="Nationality"
              defaultValue={kycQuery.data?.nationality ?? ""}
              onChange={(event) =>
                setKycDraft({ ...kycDraft, nationality: event.target.value })
              }
              required
              fullWidth
            />
          </Stack>
          <TextField
            label="Address line 1"
            defaultValue={kycQuery.data?.address_line_1 ?? ""}
            onChange={(event) =>
              setKycDraft({ ...kycDraft, address_line_1: event.target.value })
            }
            required
          />
          <TextField
            label="Address line 2"
            defaultValue={kycQuery.data?.address_line_2 ?? ""}
            onChange={(event) =>
              setKycDraft({ ...kycDraft, address_line_2: event.target.value })
            }
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              label="City"
              defaultValue={kycQuery.data?.city ?? ""}
              onChange={(event) =>
                setKycDraft({ ...kycDraft, city: event.target.value })
              }
              required
              fullWidth
            />
            <TextField
              label="Country"
              defaultValue={kycQuery.data?.country ?? ""}
              onChange={(event) =>
                setKycDraft({ ...kycDraft, country: event.target.value })
              }
              required
              fullWidth
            />
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              select
              label="ID type"
              defaultValue={kycQuery.data?.id_type ?? "national_id"}
              onChange={(event) =>
                setKycDraft({ ...kycDraft, id_type: event.target.value })
              }
              required
              fullWidth
            >
              <MenuItem value="national_id">National ID</MenuItem>
              <MenuItem value="passport">Passport</MenuItem>
              <MenuItem value="driving_license">Driving license</MenuItem>
            </TextField>
            <TextField
              label="ID number"
              onChange={(event) =>
                setKycDraft({ ...kycDraft, id_number: event.target.value })
              }
              required={kycQuery.data?.status === "not_started"}
              fullWidth
            />
          </Stack>
          <Button
            variant="outlined"
            component="label"
            sx={{ alignSelf: "flex-start" }}
          >
            {kycDocument ? kycDocument.name : "Upload ID document"}
            <input
              hidden
              type="file"
              accept="image/jpeg,image/png,application/pdf"
              onChange={(event) =>
                setKycDocument(event.target.files?.[0] ?? null)
              }
            />
          </Button>
          <FormControlLabel
            control={
              <Checkbox
                checked={kycConsent}
                onChange={(event) => setKycConsent(event.target.checked)}
              />
            }
            label="I consent to Credence storing and reviewing this information for identity verification."
          />
          <Button
            type="submit"
            variant="contained"
            disabled={submitKycMutation.isPending || !kycConsent}
            sx={{ alignSelf: "flex-start" }}
          >
            {kycQuery.data?.status === "not_started"
              ? "Submit for review"
              : "Update verification details"}
          </Button>
        </Stack>
      </Paper>
      <Box className="profile-detail-grid" sx={{ mt: 2 }}>
        {[
          ["Connected accounts", `${accounts.length} connected`],
          ["Profile status", "Private to your workspace"],
        ].map(([label, value]) => (
          <Paper variant="outlined" key={label} className="surface-panel">
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 750, mt: 0.7 }}>
              {value}
            </Typography>
          </Paper>
        ))}
      </Box>
    </>
  );
}
