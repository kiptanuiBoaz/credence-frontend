"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import {
  Alert,
  Box,
  Button,
  Container,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import {
  DemoRole,
  demoRoles,
  roleDetails,
  roleLabels,
  sessionChangeEvent,
  sessionStorageKey,
} from "@/lib/demo-auth";
import { Stack } from "@/components/flex-stack";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState<DemoRole>(DemoRole.ORGANIZATION_OWNER);
  const [error, setError] = useState("");

  function createDemoWorkspace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !name.trim() ||
      !email.trim() ||
      (role !== DemoRole.CREATOR && !organization.trim())
    ) {
      setError("Complete each required field to continue.");
      return;
    }

    const session = {
      name: name.trim(),
      email: email.trim(),
      role,
      organization:
        role === DemoRole.CREATOR ? "Independent creator" : organization.trim(),
    };
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(session));
    window.dispatchEvent(new Event(sessionChangeEvent));
    router.replace(`/workspace/${roleDetails[role].home}`);
  }

  return (
    <Box component="main" className="signin-page">
      <Container
        maxWidth="sm"
        sx={{ minHeight: "100vh", py: { xs: 2, md: 4 } }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ minHeight: 54, mb: { xs: 4, md: 7 } }}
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
          <Button component={Link} href="/sign-in" variant="text">
            Sign in
          </Button>
        </Stack>

        <Paper component="section" elevation={0} className="signin-panel">
          <Typography
            variant="overline"
            color="primary.main"
            sx={{ fontWeight: 800 }}
          >
            DEMO ACCESS
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5, mb: 0.7 }}>
            Create a demo workspace
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Choose a role and explore the workspace built for it.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={createDemoWorkspace} noValidate>
            <Stack spacing={2.2}>
              <TextField
                label="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                fullWidth
                required
              />
              <TextField
                label="Work email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                fullWidth
                required
              />
              {role !== DemoRole.CREATOR && (
                <TextField
                  label="Organization name"
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                  autoComplete="organization"
                  fullWidth
                  required
                />
              )}
              <FormControl fullWidth>
                <InputLabel id="signup-role-label">Explore as</InputLabel>
                <Select
                  labelId="signup-role-label"
                  value={role}
                  label="Explore as"
                  onChange={(event) => setRole(event.target.value as DemoRole)}
                >
                  {demoRoles.map((demoRole) => (
                    <MenuItem key={demoRole} value={demoRole}>
                      {roleLabels[demoRole]}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>{roleDetails[role].description}</FormHelperText>
              </FormControl>
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRounded />}
              >
                Create demo workspace
              </Button>
            </Stack>
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block", mt: 2.5 }}
          >
            Demo only: this creates a browser session for the selected role. No
            production account or password is created or stored.
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
