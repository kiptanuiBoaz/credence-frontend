import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import AssessmentRounded from "@mui/icons-material/AssessmentRounded";
import CableRounded from "@mui/icons-material/CableRounded";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import FactCheckRounded from "@mui/icons-material/FactCheckRounded";
import GroupsRounded from "@mui/icons-material/GroupsRounded";
import InsightsRounded from "@mui/icons-material/InsightsRounded";
import LanguageRounded from "@mui/icons-material/LanguageRounded";
import NorthEastRounded from "@mui/icons-material/NorthEastRounded";
import PersonSearchRounded from "@mui/icons-material/PersonSearchRounded";
import VerifiedRounded from "@mui/icons-material/VerifiedRounded";
import Image from "next/image";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

const signals = [
  { label: "Creator profile", detail: "Source-linked", icon: VerifiedRounded },
  {
    label: "Audience metrics",
    detail: "Coverage shown",
    icon: InsightsRounded,
  },
  {
    label: "Audit findings",
    detail: "Human reviewed",
    icon: CheckCircleRounded,
  },
];

const steps = [
  {
    number: "01",
    title: "Find creators who fit the brief.",
    description:
      "Search by niche, geography, platform, language, audience size, and engagement using available data.",
  },
  {
    number: "02",
    title: "Understand the evidence.",
    description:
      "Review creator profiles, content history, audience signals, and audit findings with sources and coverage visible.",
  },
  {
    number: "03",
    title: "Bring research into the workflow.",
    description:
      "Build shortlists, manage campaigns, compare creators, and share evidence-backed reports with your team.",
  },
];

const features = [
  {
    title: "Creator discovery",
    description:
      "Explore creators by niche, location, platform, language, audience, and engagement. Estimates stay clearly labeled.",
    icon: PersonSearchRounded,
    section: "discover",
  },
  {
    title: "Creator profiles",
    description:
      "Bring public profiles, available account metrics, content history, and collection dates into one view.",
    icon: GroupsRounded,
    section: "creators",
  },
  {
    title: "Evidence-backed audits",
    description:
      "Review data coverage, source links, confidence, and findings that remain advisory until a person reviews them.",
    icon: FactCheckRounded,
    section: "audits",
  },
  {
    title: "Campaign workspaces",
    description:
      "Keep shortlists, creator assignments, campaign stages, and performance notes together for your team.",
    icon: CampaignRounded,
    section: "campaigns",
  },
  {
    title: "Reports and comparisons",
    description:
      "Share creator comparisons and intelligence reports with evidence, data freshness, and limitations attached.",
    icon: AssessmentRounded,
    section: "reports",
  },
  {
    title: "Authorized integrations",
    description:
      "Connect approved sources, review permissions, and keep synchronization health visible in the workspace.",
    icon: CableRounded,
    section: "integrations",
  },
];

function TrustProfile() {
  return (
    <Box
      aria-label="Example Credence creator intelligence profile"
      sx={{
        position: "relative",
        maxWidth: 520,
        mx: "auto",
        pt: { xs: 2, sm: 3 },
        pb: { xs: 4, sm: 5 },
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: { xs: "12% 2% 12% 3%", sm: "8% 0 8% 7%" },
          borderRadius: "50% 45% 45% 50%",
          background:
            "radial-gradient(ellipse at 48% 48%, rgba(216, 236, 220, .88), rgba(231, 240, 216, .5) 52%, rgba(246, 247, 242, 0) 72%)",
          transform: "rotate(-8deg)",
        }}
      />
      <Paper
        variant="outlined"
        sx={{
          position: "relative",
          p: { xs: 2.25, sm: 3.25 },
          borderColor: "#e2e8e1",
          boxShadow: "0 24px 70px rgba(29, 61, 47, .12)",
          transform: { sm: "rotate(1.2deg)" },
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "space-between", mb: 3 }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Avatar
              variant="rounded"
              sx={{
                width: 44,
                height: 44,
                bgcolor: "#edf3e8",
                color: "primary.main",
              }}
            >
              <LanguageRounded />
            </Avatar>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                Nia Wanjiku
              </Typography>
              <Typography variant="caption" color="text.secondary">
                @nia.builds · Nairobi, Kenya
              </Typography>
            </Box>
          </Stack>
          <VerifiedRounded
            color="success"
            aria-label="Verified creator profile"
          />
        </Stack>

        <Divider />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 2, sm: 3 }}
          sx={{ alignItems: "center", py: 3 }}
        >
          <Box
            sx={{
              width: 112,
              height: 112,
              flexShrink: 0,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              background:
                "conic-gradient(#277b5d 0deg 328deg, #e8eee7 328deg 360deg)",
            }}
          >
            <Stack
              sx={{
                alignItems: "center",
                justifyContent: "center",
                width: 94,
                height: 94,
                borderRadius: "50%",
                bgcolor: "white",
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>
                94%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                data confidence
              </Typography>
            </Stack>
          </Box>
          <Box sx={{ width: "100%" }}>
            <Chip
              icon={<CheckCircleRounded />}
              label="Evidence available"
              color="success"
              size="small"
              sx={{ mb: 1 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Profile and audience information with source coverage shown up
              front.
            </Typography>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 0.75 }}
            >
              <Typography variant="caption" color="text.secondary">
                Audience engagement
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 800 }}>
                5.8%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={94}
              sx={{ height: 6, borderRadius: 5, bgcolor: "#e8eee7" }}
            />
          </Box>
        </Stack>

        <Divider />

        <Stack spacing={1.5} sx={{ pt: 2.25 }}>
          {signals.map(({ label, detail, icon: Icon }) => (
            <Stack
              key={label}
              direction="row"
              spacing={1.25}
              sx={{ alignItems: "center" }}
            >
              <Icon sx={{ color: "success.main", fontSize: 19 }} />
              <Typography variant="body2" sx={{ flex: 1, fontWeight: 650 }}>
                {label}
              </Typography>
              <Typography
                variant="caption"
                color="success.dark"
                sx={{ fontWeight: 800 }}
              >
                {detail}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Paper>

      <Paper
        variant="outlined"
        sx={{
          position: "absolute",
          right: { xs: -4, sm: -24 },
          bottom: 0,
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1.25,
          borderColor: "#e8ece5",
          boxShadow: "0 12px 32px rgba(29, 61, 47, .1)",
        }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            bgcolor: "secondary.light",
            color: "secondary.dark",
          }}
        >
          <InsightsRounded fontSize="small" />
        </Avatar>
        <Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: "block" }}
          >
            Data coverage
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            Sources linked
          </Typography>
        </Box>
        <CheckCircleRounded color="success" fontSize="small" />
      </Paper>
    </Box>
  );
}

export default function Home() {
  return (
    <Box component="main">
      <Box
        component="header"
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
          bgcolor: "background.default",
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: 76,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Box
                aria-hidden="true"
                sx={{
                  width: 30,
                  height: 30,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 1,
                  bgcolor: "primary.main",
                  color: "white",
                }}
              >
                <Image
                  src="/icon.png"
                  alt=""
                  width={30}
                  height={30}
                  style={{ borderRadius: 4, objectFit: "cover" }}
                />
              </Box>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, letterSpacing: "0" }}
              >
                credence
              </Typography>
            </Stack>
            <Stack
              component="nav"
              aria-label="Main navigation"
              direction="row"
              spacing={{ xs: 1, sm: 3 }}
              sx={{ alignItems: "center" }}
            >
              <Box
                component="a"
                href="#platform"
                sx={{
                  display: { xs: "none", sm: "block" },
                  color: "text.secondary",
                  fontSize: 14,
                }}
              >
                Platform
              </Box>
              <Box
                component="a"
                href="#how-it-works"
                sx={{
                  display: { xs: "none", sm: "block" },
                  color: "text.secondary",
                  fontSize: 14,
                }}
              >
                How it works
              </Box>
              <Button
                href="/sign-in"
                variant="text"
                color="primary"
                size="small"
              >
                Sign in
              </Button>
              <Button
                href="/sign-up"
                variant="contained"
                color="primary"
                size="small"
                endIcon={<ArrowOutwardRounded />}
              >
                Sign up
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Box
        component="section"
        aria-labelledby="hero-title"
        sx={{
          overflow: "hidden",
          background:
            "radial-gradient(ellipse at 78% 45%, rgba(221, 236, 218, .68), transparent 37%), #f6f7f2",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.02fr .98fr" },
              alignItems: "center",
              gap: { xs: 1, md: 5 },
              minHeight: { md: 620 },
              py: { xs: 7, sm: 9, md: 8 },
            }}
          >
            <Box sx={{ maxWidth: 570, position: "relative", zIndex: 1 }}>
              <Chip
                label="CREATOR INTELLIGENCE, GROUNDED IN EVIDENCE"
                size="small"
                sx={{
                  mb: 2.5,
                  height: 28,
                  bgcolor: "#e6eee2",
                  color: "primary.dark",
                  fontSize: 10,
                  letterSpacing: "0.08em",
                }}
              />
              <Typography
                id="hero-title"
                variant="h1"
                sx={{
                  fontSize: { xs: 42, sm: 56, md: 64 },
                  maxWidth: 590,
                  mb: 2.5,
                }}
              >
                Find the right creators. See the evidence.
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                  maxWidth: 500,
                  fontSize: { xs: 17, sm: 19 },
                  fontWeight: 450,
                  lineHeight: 1.65,
                }}
              >
                Discover relevant creators, understand audience signals, and
                bring every recommendation back to its source.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 3.5 }}
              >
                <Button
                  href="/sign-up"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRounded />}
                >
                  Create a demo workspace
                </Button>
                <Button href="/sign-in" variant="outlined" size="large">
                  Sign in
                </Button>
                <Button
                  component="a"
                  href="#platform"
                  variant="text"
                  size="large"
                  color="inherit"
                >
                  Explore features
                </Button>
              </Stack>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center", mt: 3.5 }}
              >
                <Stack
                  direction="row"
                  spacing={-0.8}
                  sx={{ alignItems: "center" }}
                >
                  {[
                    ["#e6c6a9", "AM"],
                    ["#b8cdb8", "JR"],
                    ["#dbc78d", "SK"],
                  ].map(([color, initials]) => (
                    <Avatar
                      key={initials}
                      sx={{
                        width: 29,
                        height: 29,
                        fontSize: 10,
                        fontWeight: 800,
                        color: "#344139",
                        bgcolor: color,
                        border: "2px solid #f6f7f2",
                      }}
                    >
                      {initials}
                    </Avatar>
                  ))}
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Built for research teams, campaign managers, and creators.
                </Typography>
              </Stack>
            </Box>
            <TrustProfile />
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        aria-label="Trusted across industries"
        sx={{ bgcolor: "#fff", py: 3.5 }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 3 }}
            sx={{ alignItems: "center", justifyContent: "space-between" }}
          >
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 700 }}
            >
              ONE WORKSPACE FOR
            </Typography>
            {[
              ["Research teams", "#243b33"],
              ["Campaign managers", "#62765b"],
              ["Influencer auditors", "#414b44"],
              ["Creators", "#366a5a"],
            ].map(([name, color]) => (
              <Typography
                key={name}
                variant="subtitle2"
                sx={{ color, fontWeight: 800, letterSpacing: "0.04em" }}
              >
                {name}
              </Typography>
            ))}
          </Stack>
        </Container>
      </Box>

      <Box
        component="section"
        id="platform"
        aria-labelledby="platform-title"
        sx={{ py: { xs: 9, md: 13 } }}
      >
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 700, mb: 6 }}>
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ fontWeight: 800, letterSpacing: "0.1em" }}
            >
              THE CREATOR INTELLIGENCE WORKSPACE
            </Typography>
            <Typography
              id="platform-title"
              variant="h2"
              sx={{ fontSize: { xs: 34, md: 46 }, mt: 1, mb: 2 }}
            >
              From first search to client-ready report.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 620, lineHeight: 1.8 }}
            >
              One role-aware workspace for creator research, due diligence,
              campaign planning, and sharing findings with the people who need
              them.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
              columnGap: { xs: 3, md: 5 },
              rowGap: { xs: 4, md: 5 },
            }}
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Box
                  key={feature.title}
                  sx={{
                    pt: 2.5,
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Icon sx={{ color: "primary.main", fontSize: 24, mb: 1.5 }} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 750, mb: 1.25, maxWidth: 300 }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.8, maxWidth: 340 }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="how-it-works"
        aria-labelledby="principles-title"
        sx={{ bgcolor: "#173a31", color: "#fff", py: { xs: 8, md: 10 } }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              alignItems: "center",
              gap: { xs: 4, md: 8 },
            }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{
                  color: "#e6bd67",
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                }}
              >
                CLEAR EVIDENCE, HUMAN OVERSIGHT
              </Typography>
              <Typography
                id="principles-title"
                variant="h2"
                sx={{ fontSize: { xs: 34, md: 46 }, mt: 1.5, mb: 2.5 }}
              >
                Useful signals, without pretending to know more than the data.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,.72)",
                  maxWidth: 510,
                  lineHeight: 1.8,
                }}
              >
                Separate verified facts, calculated metrics, estimates, and AI
                interpretations. Keep source context and review controls close
                to every consequential finding.
              </Typography>
              <Button
                href="/sign-up"
                variant="contained"
                color="secondary"
                endIcon={<ArrowOutwardRounded />}
                sx={{ mt: 3.5 }}
              >
                Create a demo workspace
              </Button>
            </Box>
            <Stack
              spacing={0}
              divider={
                <Divider sx={{ borderColor: "rgba(255,255,255,.16)" }} />
              }
            >
              {steps.map((step) => (
                <Stack
                  key={step.number}
                  direction="row"
                  spacing={2.5}
                  sx={{ py: 2.5 }}
                >
                  <Typography
                    variant="h6"
                    sx={{ minWidth: 34, color: "#e6bd67", fontWeight: 700 }}
                  >
                    {step.number}
                  </Typography>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 750, mb: 0.5 }}>
                      {step.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255,255,255,.68)", lineHeight: 1.7 }}
                    >
                      {step.description}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        id="contact"
        aria-labelledby="contact-title"
        sx={{ py: { xs: 8, md: 11 } }}
      >
        <Container maxWidth="md">
          <Box sx={{ textAlign: "center", maxWidth: 740, mx: "auto" }}>
            <Typography
              variant="overline"
              color="primary.main"
              sx={{ fontWeight: 800, letterSpacing: "0.1em" }}
            >
              START WITH THE FULL RESEARCH WORKFLOW
            </Typography>
            <Typography
              id="contact-title"
              variant="h2"
              sx={{ fontSize: { xs: 34, md: 48 }, mt: 1.5, mb: 2 }}
            >
              See how Credence fits your team.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.8 }}
            >
              Create a demo workspace, choose a role, and explore the tools for
              discovery, audits, campaigns, and reporting.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{ mt: 3.5, justifyContent: "center" }}
            >
              <Button
                href="/sign-up"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardRounded />}
              >
                Sign up for the demo
              </Button>
              <Button href="/sign-in" variant="outlined" size="large">
                Sign in
              </Button>
              <Button
                component="a"
                href="mailto:hello@credence.example"
                variant="text"
                size="large"
                endIcon={<NorthEastRounded />}
              >
                Contact us
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{ borderTop: "1px solid", borderColor: "divider", bgcolor: "#fff" }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              py: 3.5,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Image
                src="/android-chrome-192x192.png"
                alt=""
                width={22}
                height={22}
                style={{ borderRadius: 3, objectFit: "cover" }}
              />
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                credence
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ ml: 1 }}
              >
                © Credence
              </Typography>
            </Stack>
            <Stack direction="row" spacing={3}>
              <Box
                component="a"
                href="#platform"
                sx={{ color: "text.secondary", fontSize: 13 }}
              >
                Platform
              </Box>
              <Box
                component="a"
                href="/terms"
                sx={{ color: "text.secondary", fontSize: 13 }}
              >
                Terms
              </Box>
              <Box
                component="a"
                href="/privacy"
                sx={{ color: "text.secondary", fontSize: 13 }}
              >
                Privacy
              </Box>
              <Box
                component="a"
                href="mailto:hello@credence.example"
                sx={{ color: "text.secondary", fontSize: 13 }}
              >
                Contact
              </Box>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
