"use client";

import { Button, CircularProgress, Divider, Stack } from "@mui/material";
import { ensureCsrfCookie } from "@/hooks/queries/ensure-csrf-cookie";
import { useSocialProviders } from "@/hooks/queries/useSocialProviders";
import type { TSocialProvider } from "@/types/api.types";

export function SocialAuthButtons() {
  const providers = useSocialProviders();
  const callbackUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/callback`;

  async function redirectToProvider(provider: TSocialProvider["id"]) {
    await ensureCsrfCookie();
    const csrfToken = document.cookie
      .split("; ")
      .find((entry) => entry.startsWith("csrftoken="))
      ?.split("=")[1];
    const form = document.createElement("form");
    form.method = "POST";
    form.action = `${process.env.NEXT_PUBLIC_SERVER_URL}/_allauth/browser/v1/auth/provider/redirect`;
    for (const [name, value] of Object.entries({
      provider,
      process: "login",
      callback_url: callbackUrl,
      csrfmiddlewaretoken: csrfToken ?? "",
    })) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }
    document.body.appendChild(form);
    form.submit();
  }

  if (providers.isPending) return <CircularProgress size={20} />;
  if (!providers.data?.providers.length) return null;

  return (
    <>
      <Stack spacing={1}>
        {providers.data.providers.map((provider) => (
          <Button
            key={provider.id}
            type="button"
            variant="outlined"
            fullWidth
            onClick={() => void redirectToProvider(provider.id)}
          >
            Continue with {provider.label}
          </Button>
        ))}
      </Stack>
      <Divider>or use email</Divider>
    </>
  );
}
