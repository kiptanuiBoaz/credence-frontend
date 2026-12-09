import ArrowForwardRounded from "@mui/icons-material/ArrowForwardRounded";
import ArrowOutwardRounded from "@mui/icons-material/ArrowOutwardRounded";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import FingerprintRounded from "@mui/icons-material/FingerprintRounded";
import GppGoodRounded from "@mui/icons-material/GppGoodRounded";
import InsightsRounded from "@mui/icons-material/InsightsRounded";
import LanguageRounded from "@mui/icons-material/LanguageRounded";
import NorthEastRounded from "@mui/icons-material/NorthEastRounded";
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
  { label: "Company registration", detail: "Verified", icon: GppGoodRounded },
  { label: "Director identity", detail: "Verified", icon: FingerprintRounded },
  { label: "Sanctions screening", detail: "Clear", icon: CheckCircleRounded },
];

const steps = [
  {
    number: "01",
    title: "Know who is on the other side.",
    description:
      "Confirm the people and businesses behind every new relationship with checks that stay current.",
  },
  {
    number: "02",
    title: "See the whole picture.",
    description:
      "Bring ownership, compliance, and reputation signals into one clear, shareable profile.",
  },
  {
    number: "03",
    title: "Move forward with confidence.",
    description:
      "Give every team a consistent view of risk, so good decisions never get stuck in a queue.",
  },
];

function TrustProfile() {
  return (
    <Box
      aria-label="Example Credence business verification profile"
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
                Northstar Logistics
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Business profile · Updated today
              </Typography>
            </Box>
          </Stack>
          <VerifiedRounded color="success" aria-label="Verified business" />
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
                91
              </Typography>
              <Typography variant="caption" color="text.secondary">
                trust score
              </Typography>
            </Stack>
          </Box>
          <Box sx={{ width: "100%" }}>
            <Chip
              icon={<CheckCircleRounded />}
              label="Strong standing"
              color="success"
              size="small"
              sx={{ mb: 1 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              A clear profile, built from reliable sources and refreshed as
              things change.
            </Typography>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", mb: 0.75 }}
            >
              <Typography variant="caption" color="text.secondary">
                Profile confidence
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 800 }}>
                91%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={91}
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
            Risk signals
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 800 }}>
            All looking good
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
                  src="/android-chrome-192x192.png"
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
                component="a"
                href="#contact"
                variant="contained"
                color="primary"
                size="small"
                endIcon={<ArrowOutwardRounded />}
              >
                Talk to our team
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
                label="BUSINESS TRUST, MADE CLEAR"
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
                Trust that moves business forward.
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
                Know who you work with. Make confident decisions. Build
                relationships that last.
              </Typography>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 3.5 }}
              >
                <Button
                  component="a"
                  href="#contact"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardRounded />}
                >
                  See Credence in action
                </Button>
                <Button
                  component="a"
                  href="#platform"
                  variant="text"
                  size="large"
                  color="inherit"
                >
                  Explore the platform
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
                  Built for teams where trust matters.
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
              A CLEARER STANDARD FOR
            </Typography>
            {[
              ["NORTHSTAR", "#243b33"],
              ["fieldwork", "#62765b"],
              ["KIN + CO.", "#414b44"],
              ["MERIDIAN", "#9b7836"],
              ["goodwell", "#366a5a"],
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
              CLARITY AT EVERY STEP
            </Typography>
            <Typography
              id="platform-title"
              variant="h2"
              sx={{ fontSize: { xs: 34, md: 46 }, mt: 1, mb: 2 }}
            >
              Better decisions start with a fuller picture.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 620, lineHeight: 1.8 }}
            >
              Credence brings the signals that matter together, so your team can
              spend less time chasing proof and more time building good
              partnerships.
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: { xs: 4, md: 5 },
            }}
          >
            {steps.map((step) => (
              <Box
                key={step.number}
                sx={{ pt: 2.5, borderTop: "1px solid", borderColor: "divider" }}
              >
                <Typography
                  variant="overline"
                  color="secondary.dark"
                  sx={{ fontWeight: 800 }}
                >
                  {step.number} / 03
                </Typography>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 750, mt: 2, mb: 1.5, maxWidth: 300 }}
                >
                  {step.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ lineHeight: 1.8, maxWidth: 340 }}
                >
                  {step.description}
                </Typography>
              </Box>
            ))}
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
                CONFIDENCE, NOT COMPLEXITY
              </Typography>
              <Typography
                id="principles-title"
                variant="h2"
                sx={{ fontSize: { xs: 34, md: 46 }, mt: 1.5, mb: 2.5 }}
              >
                The right checks. A human-readable answer.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "rgba(255,255,255,.72)",
                  maxWidth: 510,
                  lineHeight: 1.8,
                }}
              >
                From first review to ongoing monitoring, Credence makes trust
                easier to understand, share, and act on.
              </Typography>
              <Button
                component="a"
                href="#contact"
                variant="contained"
                color="secondary"
                endIcon={<ArrowOutwardRounded />}
                sx={{ mt: 3.5 }}
              >
                Meet your new trust workflow
              </Button>
            </Box>
            <Stack
              spacing={0}
              divider={
                <Divider sx={{ borderColor: "rgba(255,255,255,.16)" }} />
              }
            >
              {[
                [
                  "A steady signal",
                  "Refreshable profiles keep pace as your relationships change.",
                ],
                [
                  "A shared language",
                  "Clear evidence helps every team make consistent decisions.",
                ],
                [
                  "A considered process",
                  "Privacy-conscious checks give people context, not just flags.",
                ],
              ].map(([title, detail], index) => (
                <Stack
                  key={title}
                  direction="row"
                  spacing={2.5}
                  sx={{ py: 2.5 }}
                >
                  <Typography
                    variant="h6"
                    sx={{ minWidth: 34, color: "#e6bd67", fontWeight: 700 }}
                  >
                    0{index + 1}
                  </Typography>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 750, mb: 0.5 }}>
                      {title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: "rgba(255,255,255,.68)", lineHeight: 1.7 }}
                    >
                      {detail}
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
              YOUR NEXT GOOD PARTNERSHIP STARTS HERE
            </Typography>
            <Typography
              id="contact-title"
              variant="h2"
              sx={{ fontSize: { xs: 34, md: 48 }, mt: 1.5, mb: 2 }}
            >
              Make trust part of how you grow.
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ lineHeight: 1.8 }}
            >
              Get a closer look at how Credence can bring clarity to your
              business relationships.
            </Typography>
            <Button
              component="a"
              href="mailto:hello@credence.example"
              variant="contained"
              size="large"
              endIcon={<NorthEastRounded />}
              sx={{ mt: 3.5 }}
            >
              Start a conversation
            </Button>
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
