import Image from "next/image";
import Link from "next/link";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import type { ReactNode } from "react";

interface ILegalSection {
  title: string;
  children: ReactNode;
}

export function LegalPage({
  eyebrow,
  title,
  summary,
  effectiveDate,
  sections,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  effectiveDate: string;
  sections: ILegalSection[];
}) {
  return (
    <Box
      component="main"
      sx={{ minHeight: "100vh", bgcolor: "#f7f9f5", color: "#20362f" }}
    >
      <Container maxWidth="md" sx={{ py: { xs: 3, md: 6 } }}>
        <Stack
          direction="row"
          sx={{
            mb: { xs: 5, md: 8 },
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link href="/" aria-label="Credence home">
            <Image src="/icon.png" alt="Credence" width={34} height={34} />
          </Link>
          <Link href="/">
            <Button startIcon={<ArrowBackRounded />} variant="text">
              Back to Credence
            </Button>
          </Link>
        </Stack>

        <Typography
          variant="overline"
          color="primary.main"
          sx={{ fontWeight: 800 }}
        >
          {eyebrow}
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 850,
            mt: 1,
            fontSize: { xs: 36, md: 56 },
            lineHeight: 1.08,
            letterSpacing: 0,
          }}
        >
          {title}
        </Typography>
        <Typography
          color="text.secondary"
          sx={{
            mt: 2.5,
            maxWidth: 680,
            fontSize: { xs: 16, md: 18 },
            lineHeight: 1.7,
          }}
        >
          {summary}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2 }}
        >
          Effective {effectiveDate}
        </Typography>

        <Divider sx={{ my: { xs: 4, md: 6 } }} />

        <Stack spacing={{ xs: 4, md: 5 }}>
          {sections.map((section) => (
            <Box component="section" key={section.title}>
              <Typography
                variant="h5"
                sx={{ fontWeight: 800, mb: 1.4, letterSpacing: 0 }}
              >
                {section.title}
              </Typography>
              <Box
                sx={{
                  color: "#52645b",
                  lineHeight: 1.8,
                  "& p": { m: 0, "& + p": { mt: 1.4 } },
                  "& ul": { m: 0, pl: 2.5 },
                  "& li + li": { mt: 0.7 },
                  "& a": { color: "primary.main", fontWeight: 700 },
                }}
              >
                {section.children}
              </Box>
            </Box>
          ))}
        </Stack>

        <Divider sx={{ mt: { xs: 5, md: 8 }, mb: 3 }} />
        <Typography variant="caption" color="text.secondary">
          Questions about these terms or your privacy? Contact
          privacy@credence.social.
        </Typography>
      </Container>
    </Box>
  );
}
