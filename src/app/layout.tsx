import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Credence | Trust, verified",
  description:
    "A clearer way to verify partners, assess risk, and build business relationships with confidence.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
