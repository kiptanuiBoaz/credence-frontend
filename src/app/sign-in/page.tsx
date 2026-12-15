"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import TrendingUpRounded from "@mui/icons-material/TrendingUpRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useAllauthLogin } from "@/hooks/queries/useAllauthLogin";
import { useCreateOrganization } from "@/hooks/queries/useCreateOrganization";
import { useUpdateCreatorProfile } from "@/hooks/queries/useUpdateCreatorProfile";
import { fetchOnboarding } from "@/hooks/queries/useOnboarding";
import { useAcceptInvitation } from "@/hooks/queries/useAcceptInvitation";
import { useVerifyEmail } from "@/hooks/queries/useVerifyEmail";
import { useResendVerificationCode } from "@/hooks/queries/useResendVerificationCode";
import { queryKeys } from "@/hooks/queries/query-keys";
import { completeWorkspaceAuth } from "@/services/complete-auth";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { Stack } from "@/components/common/Stack";

export default function SignInPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const loginMutation = useAllauthLogin();
  const createOrganization = useCreateOrganization();
  const updateCreatorProfile = useUpdateCreatorProfile();
  const acceptInvitation = useAcceptInvitation();
  const verifyEmail = useVerifyEmail();
  const resendCode = useResendVerificationCode();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function continueAfterAuthentication() {
    const invitation = new URLSearchParams(window.location.search).get(
      "invite",
    );
    if (invitation) await acceptInvitation.mutateAsync(invitation);
    const onboarding = await queryClient.fetchQuery({
      queryKey: queryKeys.onboarding,
      queryFn: fetchOnboarding,
      staleTime: 0,
    });
    if (!onboarding.intent) {
      router.replace("/onboarding");
      return;
    }
    const home = await completeWorkspaceAuth(
      queryClient,
      { flow: "signin", accountKind: onboarding.intent },
      {
        createOrganization: createOrganization.mutateAsync,
        updateCreatorProfile: updateCreatorProfile.mutateAsync,
      },
    );
    router.replace(`/workspace/${home}`);
  }

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter your email and password to continue.");
      return;
    }
    try {
      const authResult = (await loginMutation.mutateAsync({
        email: email.trim(),
        password,
      })) as { status?: number };
      if (authResult.status === 401) {
        setPendingVerification(true);
        setNotice(`Verify the six-digit code sent to ${email.trim()}.`);
        return;
      }
      await continueAfterAuthentication();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in.");
    }
  }

  async function verifyExistingAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the six-digit code from your email.");
      return;
    }
    try {
      await verifyEmail.mutateAsync(code);
      await continueAfterAuthentication();
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Invalid verification code.",
      );
    }
  }

  async function resendLoginCode() {
    try {
      await resendCode.mutateAsync();
      setNotice("A new verification code is on its way.");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to resend the code.",
      );
    }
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
              {pendingVerification
                ? "Verify your email"
                : "Sign in to Credence"}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {pendingVerification
                ? "Complete email verification before opening your workspace."
                : "Continue with your Credence account to open your workspace."}
            </Typography>

            {notice && (
              <Alert severity="info" sx={{ mb: 2 }}>
                {notice}
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            {pendingVerification ? (
              <Box component="form" onSubmit={verifyExistingAccount} noValidate>
                <Stack spacing={2.2}>
                  <TextField
                    label="Six-digit code"
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    autoComplete="one-time-code"
                    slotProps={{
                      htmlInput: { inputMode: "numeric", maxLength: 6 },
                    }}
                    fullWidth
                    required
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={verifyEmail.isPending}
                  >
                    Verify and continue
                  </Button>
                  <Button
                    type="button"
                    variant="text"
                    onClick={resendLoginCode}
                    disabled={resendCode.isPending}
                  >
                    Resend code
                  </Button>
                </Stack>
              </Box>
            ) : (
              <Box component="form" onSubmit={signIn} noValidate>
                <Stack spacing={2.2}>
                  <SocialAuthButtons />
                  <TextField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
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
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardRounded />}
                    sx={{ mt: 0.5 }}
                    disabled={
                      loginMutation.isPending ||
                      createOrganization.isPending ||
                      updateCreatorProfile.isPending
                    }
                  >
                    Sign in
                  </Button>
                </Stack>
              </Box>
            )}

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block" }}
            >
              New to Credence? <Link href="/sign-up">Create an account</Link>
            </Typography>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}
