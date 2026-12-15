import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "../styles/globals.css";
import { Providers } from "./Providers";

export const metadata: Metadata = {
  title: "Credence | Trust, verified",
  description:
    "A clearer way to verify partners, assess risk, and build business relationships with confidence.",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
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
