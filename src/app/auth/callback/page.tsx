"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CircularProgress, Container, Typography } from "@mui/material";
import { useCurrentUser } from "@/hooks/queries/useCurrentUser";

export default function AuthCallbackPage() {
  const router = useRouter();
  const user = useCurrentUser();

  useEffect(() => {
    if (user.isSuccess) router.replace("/onboarding");
    if (user.isError) router.replace("/sign-up");
  }, [router, user.isError, user.isSuccess]);

  return (
    <Container
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
        gap: 2,
      }}
    >
      <CircularProgress />
      <Typography color="text.secondary">
        Completing secure sign-in...
      </Typography>
    </Container>
  );
}
