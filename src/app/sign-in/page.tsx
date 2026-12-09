"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import LockOutlined from "@mui/icons-material/LockOutlined";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  demoRoles,
  DemoRole,
  roleDetails,
  roleLabels,
  sessionChangeEvent,
  sessionStorageKey,
} from "@/lib/demo-auth";
import { Stack } from "@/components/flex-stack";

export default function SignInPage() {
  const router = useRouter();
  const [role, setRole] = useState<DemoRole>(DemoRole.ORGANIZATION_OWNER);
  const [email, setEmail] = useState("maya@northstar.agency");
  const [password, setPassword] = useState("credence-demo");
  const [error, setError] = useState("");

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter an email and password to continue.");
      return;
    }

    const name = role === DemoRole.CREATOR ? "Nia Wanjiku" : "Maya Kamau";
    const session = {
      email: email.trim(),
      name,
      role,
      organization:
        role === DemoRole.CREATOR ? "Independent creator" : "Northstar Agency",
    };
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(session));
    window.dispatchEvent(new Event(sessionChangeEvent));
    router.replace(`/workspace/${roleDetails[role].home}`);
  }

  return (
    <Box component="main" className="signin-page">
      <Container
        maxWidth="lg"
        sx={{ minHeight: "100vh", py: { xs: 2, md: 3 } }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ minHeight: 54, mb: { xs: 3, md: 5 } }}
        >
          <Stack direction="row" spacing={1.2} alignItems="center">
            <Image
              src="/android-chrome-192x192.png"
              alt=""
              width={34}
              height={34}
              style={{ borderRadius: 4 }}
            />
            <Typography variant="h6" sx={{ fontWeight: 850, color: "#20362f" }}>
              credence
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <ShieldOutlined sx={{ fontSize: 17, color: "#6e8178" }} />
            <Typography variant="caption" color="text.secondary">
              Secure workspace
            </Typography>
          </Stack>
        </Stack>

        <Box className="signin-grid">
          <Box className="signin-intro">
            <Chip
              label="CREDENCE INTELLIGENCE"
              size="small"
              className="eyebrow-chip"
            />
            <Typography variant="h1" className="signin-headline">
              Better decisions start with better signals.
            </Typography>
            <Typography className="signin-description">
              Find the right creators, understand their audience, and bring
              every recommendation back to its source.
            </Typography>

            <Paper elevation={0} className="signal-preview">
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    YOUR RESEARCH SNAPSHOT
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, mt: 0.4 }}>
                    248 creators reviewed
                  </Typography>
                </Box>
                <Box className="signal-icon">
                  <TrendingUpRounded />
                </Box>
              </Stack>
              <Box
                className="signal-bars"
                aria-label="Creator engagement trend"
              >
                {[34, 48, 41, 66, 54, 74, 62, 88, 70, 96, 78, 100].map(
                  (height, index) => (
                    <Box
                      key={index}
                      className="signal-bar"
                      sx={{
                        height: `${height}%`,
                        opacity: 0.58 + index * 0.035,
                      }}
                    />
                  ),
                )}
              </Box>
              <Divider sx={{ my: 1.6 }} />
              <Stack direction="row" spacing={2.2} flexWrap="wrap" useFlexGap>
                {["Evidence linked", "Coverage visible", "Human reviewed"].map(
                  (label) => (
                    <Stack
                      key={label}
                      direction="row"
                      spacing={0.65}
                      alignItems="center"
                    >
                      <CheckCircleRounded
                        sx={{ fontSize: 15, color: "#277653" }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {label}
                      </Typography>
                    </Stack>
                  ),
                )}
              </Stack>
            </Paper>

            <Typography variant="caption" className="signin-footnote">
              Built for research teams, campaign managers, and creators.
            </Typography>
          </Box>

          <Paper component="section" elevation={0} className="signin-panel">
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ fontWeight: 800 }}
            >
              WELCOME BACK
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5, mb: 0.7 }}>
              Sign in to Credence
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Use a demo role to explore its workspace and access boundaries.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={signIn} noValidate>
              <Stack spacing={2.2}>
                <TextField
                  label="Work email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  fullWidth
                  required
                />
                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  fullWidth
                  required
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <LockOutlined
                            sx={{ fontSize: 18, color: "#7b8881" }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                />
                <FormControl fullWidth>
                  <InputLabel id="demo-role-label">Preview as</InputLabel>
                  <Select
                    labelId="demo-role-label"
                    value={role}
                    label="Preview as"
                    onChange={(event) =>
                      setRole(event.target.value as DemoRole)
                    }
                  >
                    {demoRoles.map((demoRole) => (
                      <MenuItem key={demoRole} value={demoRole}>
                        {roleLabels[demoRole]}
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {roleDetails[role].description}
                  </FormHelperText>
                </FormControl>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRounded />}
                  sx={{ mt: 0.5 }}
                >
                  Continue to workspace
                </Button>
              </Stack>
            </Box>

            <Divider sx={{ my: 2.5 }}>
              <Typography variant="caption" color="text.secondary">
                DEMO ACCESS
              </Typography>
            </Divider>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block" }}
            >
              Any non-empty email and password will work. No account is created.
            </Typography>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 2 }}
            >
              Role selection is for UI preview only. Production access must be
              enforced by authenticated server routes and APIs.
            </Typography>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
