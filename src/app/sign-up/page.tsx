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
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { useAllauthSignup } from "@/hooks/queries/useAllauthSignup";
import { useVerifyEmail } from "@/hooks/queries/useVerifyEmail";
import { useResendVerificationCode } from "@/hooks/queries/useResendVerificationCode";
import { useAllauthLogout } from "@/hooks/queries/useAllauthLogout";
import type { TAuthStatus } from "@/types/api.types";
import { sessionChangeEvent, sessionStorageKey } from "@/services/demo-auth";
import { SocialAuthButtons } from "@/components/SocialAuthButtons";
import { Stack } from "@/components/common/Stack";

export default function SignUpPage() {
  const router = useRouter();
  const signupMutation = useAllauthSignup();
  const verifyEmailMutation = useVerifyEmail();
  const resendMutation = useResendVerificationCode();
  const logoutMutation = useAllauthLogout();
  const [step, setStep] = useState<"credentials" | "verify">("credentials");
  const [alreadyAuthenticated, setAlreadyAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  async function createAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || password.length < 8) {
      setError("Enter an email and a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }
    setError("");
    try {
      const result = (await signupMutation.mutateAsync({
        email: email.trim(),
        password,
      })) as TAuthStatus;
      if (result.status === 409) {
        setAlreadyAuthenticated(true);
        setNotice(
          "This browser is already signed in. Continue with that account or sign out to create a different one.",
        );
        return;
      }
      setStep("verify");
      setNotice(`We sent a verification code to ${email.trim()}.`);
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Unable to create your account.",
      );
    }
  }

  async function verifyAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the six-digit code from your email.");
      return;
    }
    setError("");
    try {
      await verifyEmailMutation.mutateAsync(code);
      router.replace("/onboarding");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Invalid verification code.",
      );
    }
  }

  async function resendCode() {
    setError("");
    try {
      await resendMutation.mutateAsync();
      setNotice("A new verification code is on its way.");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to resend the code.",
      );
    }
  }

  async function signOutForNewAccount() {
    try {
      await logoutMutation.mutateAsync();
      window.localStorage.removeItem(sessionStorageKey);
      window.dispatchEvent(new Event(sessionChangeEvent));
      setAlreadyAuthenticated(false);
      setNotice("Signed out. You can now create a different account.");
      setError("");
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Unable to sign out.",
      );
    }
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
            {step === "credentials" ? "STEP 1 OF 3" : "STEP 2 OF 3"}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5, mb: 0.7 }}>
            {step === "credentials"
              ? "Create your Credence account"
              : "Verify your email"}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {step === "credentials"
              ? "Start with your sign-in. You will choose an organization or creator workspace after verification."
              : "Enter the six-digit code in the email we sent you."}
          </Typography>

          {notice && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {notice}
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}
          {alreadyAuthenticated && (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{ mb: 2 }}
            >
              <Button
                variant="contained"
                onClick={() => router.replace("/onboarding")}
              >
                Continue with this account
              </Button>
              <Button
                variant="outlined"
                onClick={signOutForNewAccount}
                disabled={logoutMutation.isPending}
              >
                Sign out and use another account
              </Button>
            </Stack>
          )}

          {step === "credentials" ? (
            <Box component="form" onSubmit={createAccount} noValidate>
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
                  autoComplete="new-password"
                  fullWidth
                  required
                />
                <TextField
                  label="Confirm password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  fullWidth
                  required
                />
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRounded />}
                  disabled={signupMutation.isPending}
                >
                  Send verification code
                </Button>
              </Stack>
            </Box>
          ) : (
            <Box component="form" onSubmit={verifyAccount} noValidate>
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
                  endIcon={<ArrowForwardRounded />}
                  disabled={verifyEmailMutation.isPending}
                >
                  Verify email
                </Button>
                <Button
                  variant="text"
                  disabled={resendMutation.isPending}
                  onClick={resendCode}
                >
                  Resend code
                </Button>
              </Stack>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
}
