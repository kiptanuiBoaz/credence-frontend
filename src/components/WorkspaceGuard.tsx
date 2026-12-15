"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import AssessmentRounded from "@mui/icons-material/AssessmentRounded";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import BusinessRounded from "@mui/icons-material/BusinessRounded";
import CampaignRounded from "@mui/icons-material/CampaignRounded";
import CableRounded from "@mui/icons-material/CableRounded";
import DashboardRounded from "@mui/icons-material/DashboardRounded";
import FactCheckRounded from "@mui/icons-material/FactCheckRounded";
import GroupRounded from "@mui/icons-material/GroupRounded";
import ManageAccountsRounded from "@mui/icons-material/ManageAccountsRounded";
import PersonSearchRounded from "@mui/icons-material/PersonSearchRounded";
import PolicyRounded from "@mui/icons-material/PolicyRounded";
import SupportAgentRounded from "@mui/icons-material/SupportAgentRounded";
import VerifiedUserRounded from "@mui/icons-material/VerifiedUserRounded";
import LogoutRounded from "@mui/icons-material/LogoutRounded";
import EditRounded from "@mui/icons-material/EditRounded";
import MenuRounded from "@mui/icons-material/MenuRounded";
import NotificationsNoneRounded from "@mui/icons-material/NotificationsNoneRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  ListItemIcon,
  Menu,
  MenuItem,
  Paper,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import type { SvgIconComponent } from "@mui/icons-material";
import { useAllauthLogout } from "@/hooks/queries/useAllauthLogout";
import { useCurrentUser } from "@/hooks/queries/useCurrentUser";
import { useAuthState } from "@/hooks/queries/useAuthState";
import { useAppDispatch } from "@/hooks/useRedux";
import { clearSession } from "@/store/slices/authSlice";
import {
  isDemoSession,
  DemoRole,
  roleDetails,
  roleLabels,
  sectionLabels,
  sessionChangeEvent,
  sessionStorageKey,
  type TDemoSession,
  type TWorkspaceSection,
} from "@/services/demo-auth";
import { Stack } from "@/components/common/Stack";
import Image from "next/image";

type TNavigationItem = {
  key: TWorkspaceSection;
  label: string;
  group: string;
  icon: SvgIconComponent;
};

const navigation: TNavigationItem[] = [
  {
    key: "overview",
    label: "Overview",
    group: "WORKSPACE",
    icon: DashboardRounded,
  },
  {
    key: "discover",
    label: "Discover creators",
    group: "WORKSPACE",
    icon: PersonSearchRounded,
  },
  {
    key: "creators",
    label: "Creator database",
    group: "WORKSPACE",
    icon: GroupRounded,
  },
  {
    key: "audits",
    label: "Influencer audits",
    group: "WORKSPACE",
    icon: FactCheckRounded,
  },
  {
    key: "campaigns",
    label: "Campaigns",
    group: "WORKSPACE",
    icon: CampaignRounded,
  },
  {
    key: "reports",
    label: "Reports",
    group: "WORKSPACE",
    icon: AssessmentRounded,
  },
  {
    key: "creator-overview",
    label: "Creator overview",
    group: "MY CREATOR SPACE",
    icon: DashboardRounded,
  },
  {
    key: "profile",
    label: "Profile management",
    group: "MY CREATOR SPACE",
    icon: VerifiedUserRounded,
  },
  {
    key: "connected-accounts",
    label: "Connected accounts",
    group: "MY CREATOR SPACE",
    icon: CableRounded,
  },
  {
    key: "integrations",
    label: "Integrations",
    group: "ORGANIZATION",
    icon: CableRounded,
  },
  {
    key: "settings",
    label: "Workspace settings",
    group: "ORGANIZATION",
    icon: ManageAccountsRounded,
  },
  {
    key: "organizations",
    label: "Organizations",
    group: "PLATFORM",
    icon: BusinessRounded,
  },
  {
    key: "platform-users",
    label: "Platform users",
    group: "PLATFORM",
    icon: ManageAccountsRounded,
  },
  {
    key: "data-ops",
    label: "Data operations",
    group: "PLATFORM",
    icon: AutoAwesomeRounded,
  },
  {
    key: "ai-review",
    label: "AI review queue",
    group: "PLATFORM",
    icon: FactCheckRounded,
  },
  {
    key: "compliance",
    label: "Compliance",
    group: "PLATFORM",
    icon: PolicyRounded,
  },
  {
    key: "support",
    label: "Support requests",
    group: "PLATFORM",
    icon: SupportAgentRounded,
  },
];

const SessionContext = createContext<TDemoSession | null>(null);
const SERVER_SESSION_SNAPSHOT = "__credence_server_snapshot__";

function subscribeToDemoSession(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(sessionChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(sessionChangeEvent, onChange);
  };
}

function getDemoSessionSnapshot() {
  return window.localStorage.getItem(sessionStorageKey);
}

function getServerDemoSessionSnapshot() {
  return SERVER_SESSION_SNAPSHOT;
}

export function useDemoSession() {
  return useContext(SessionContext);
}

export function WorkspaceGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const auth = useAuthState();
  const { mutateAsync: logout } = useAllauthLogout();
  const pathname = usePathname();
  const sessionSnapshot = useSyncExternalStore(
    subscribeToDemoSession,
    getDemoSessionSnapshot,
    getServerDemoSessionSnapshot,
  );
  const isHydrating = sessionSnapshot === SERVER_SESSION_SNAPSHOT;
  const session = useMemo(() => {
    if (!sessionSnapshot || isHydrating) return null;
    try {
      const parsed: unknown = JSON.parse(sessionSnapshot);
      return isDemoSession(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }, [isHydrating, sessionSnapshot]);
  const currentUser = useCurrentUser({
    enabled: Boolean(session && !isHydrating),
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileAnchor, setProfileAnchor] = useState<null | HTMLElement>(null);
  const [logoutError, setLogoutError] = useState(false);
  const requestedSection = pathname.split("/")[2] || "overview";
  const currentSection = requestedSection as TWorkspaceSection;
  const isAuthorizedSection = Boolean(
    session &&
    Object.hasOwn(sectionLabels, requestedSection) &&
    roleDetails[session.role].navigation.includes(currentSection),
  );

  useEffect(() => {
    if (isHydrating) return;
    if (!session) {
      router.replace("/sign-in");
      return;
    }

    if (!isAuthorizedSection) {
      router.replace(`/workspace/${roleDetails[session.role].home}`);
    }
    if (currentUser.isError) {
      window.localStorage.removeItem(sessionStorageKey);
      window.dispatchEvent(new Event(sessionChangeEvent));
      router.replace("/sign-in");
    }
  }, [currentUser.isError, isAuthorizedSection, isHydrating, router, session]);

  async function signOut() {
    try {
      await logout();
    } catch {
      setLogoutError(true);
      return;
    }
    window.localStorage.removeItem(sessionStorageKey);
    dispatch(clearSession());
    queryClient.clear();
    window.dispatchEvent(new Event(sessionChangeEvent));
    router.replace("/sign-in");
  }

  if (
    !session ||
    isHydrating ||
    !isAuthorizedSection ||
    currentUser.isPending
  ) {
    return (
      <Box className="workspace-loading" aria-label="Checking demo session">
        <Box className="loading-mark" />
      </Box>
    );
  }

  const allowedNavigation = navigation.filter((item) =>
    roleDetails[session.role].navigation.includes(item.key),
  );
  const groups = [...new Set(allowedNavigation.map((item) => item.group))];

  function renderNavigation(mobile = false) {
    return (
      <Stack spacing={2.2} sx={{ px: 1.5, py: 2 }}>
        {groups.map((group) => (
          <Box key={group}>
            <Typography className="nav-group-label">{group}</Typography>
            <Stack spacing={0.35}>
              {allowedNavigation
                .filter((item) => item.group === group)
                .map(({ key, label, icon: Icon }) => {
                  const active = key === currentSection;
                  return (
                    <Box
                      component="a"
                      key={key}
                      href={`/workspace/${key}`}
                      className={`nav-item${active ? " active" : ""}`}
                      onClick={() => mobile && setDrawerOpen(false)}
                      aria-current={active ? "page" : undefined}
                    >
                      <Icon sx={{ fontSize: 19 }} />
                      <span>{label}</span>
                    </Box>
                  );
                })}
            </Stack>
          </Box>
        ))}
      </Stack>
    );
  }

  return (
    <SessionContext.Provider value={session}>
      <Box className="workspace-frame">
        <Box component="aside" className="workspace-sidebar">
          <Stack
            direction="row"
            spacing={1.2}
            alignItems="center"
            className="sidebar-brand"
          >
            <Image
              src="/icon.png"
              alt=""
              width={30}
              height={30}
              style={{ borderRadius: 4 }}
            />
            <Typography variant="h6" sx={{ fontWeight: 850, letterSpacing: 0 }}>
              credence
            </Typography>
          </Stack>
          <Paper elevation={0} className="organization-switcher">
            <Avatar variant="rounded" className="organization-avatar">
              {session.organization.slice(0, 1)}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block" }}
              >
                {session.role === DemoRole.PLATFORM_ADMIN
                  ? "PLATFORM CONSOLE"
                  : "WORKSPACE"}
              </Typography>
              <Typography variant="body2" noWrap sx={{ fontWeight: 750 }}>
                {session.organization}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              ⌄
            </Typography>
          </Paper>
          {renderNavigation()}
          <Box className="sidebar-bottom">
            <Paper elevation={0} className="privacy-note">
              <Typography
                variant="caption"
                sx={{ fontWeight: 800, display: "block", mb: 0.5 }}
              >
                Evidence, not assumptions
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Findings link to sources and show when data was collected.
              </Typography>
            </Paper>
            <Divider sx={{ my: 1.4 }} />
            <Stack direction="row" spacing={1} alignItems="center">
              <Avatar className="user-avatar">
                {session.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </Avatar>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="body2" noWrap sx={{ fontWeight: 750 }}>
                  {session.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {roleLabels[session.role]}
                </Typography>
              </Box>
              <Tooltip title="Sign out">
                <IconButton
                  size="small"
                  onClick={signOut}
                  aria-label="Sign out"
                >
                  <LogoutRounded fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        </Box>

        <Box className="workspace-main">
          <Box component="header" className="workspace-topbar">
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{ minWidth: 0 }}
            >
              <IconButton
                className="mobile-menu-button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation"
              >
                <MenuRounded />
              </IconButton>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary">
                  {session.organization} /{" "}
                  {sectionLabels[currentSection] || "Workspace"}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 750 }}>
                  Research workspace
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField
                className="topbar-search"
                placeholder="Search creators, reports..."
                size="small"
                slotProps={{
                  htmlInput: { "aria-label": "Search workspace" },
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRounded
                          sx={{ fontSize: 18, color: "#87928c" }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <Tooltip title="Notifications">
                <IconButton
                  aria-label="Notifications"
                  className="notification-button"
                >
                  <NotificationsNoneRounded />
                  <span className="notification-dot" />
                </IconButton>
              </Tooltip>
              <Button
                className="profile-chip"
                onClick={(event) => setProfileAnchor(event.currentTarget)}
                aria-controls={profileAnchor ? "account-menu" : undefined}
                aria-haspopup="menu"
                aria-expanded={Boolean(profileAnchor)}
                startIcon={
                  <Avatar className="user-avatar">
                    {(auth.user?.username || session.name)
                      .slice(0, 1)
                      .toUpperCase()}
                  </Avatar>
                }
              >
                <Box sx={{ textAlign: "left" }}>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 750, lineHeight: 1.2 }}
                  >
                    {auth.user?.username || session.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {auth.isAuthenticated
                      ? roleLabels[session.role]
                      : "Syncing..."}
                  </Typography>
                </Box>
              </Button>
              <Menu
                id="account-menu"
                anchorEl={profileAnchor}
                open={Boolean(profileAnchor)}
                onClose={() => setProfileAnchor(null)}
                slotProps={{ paper: { sx: { minWidth: 220, mt: 0.5 } } }}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 800 }}>
                    {auth.user?.username || session.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {auth.user?.email || session.email}
                  </Typography>
                </Box>
                <Divider />
                <MenuItem
                  onClick={() => {
                    setProfileAnchor(null);
                    router.push(
                      session.role === DemoRole.CREATOR
                        ? "/workspace/profile"
                        : "/workspace/settings",
                    );
                  }}
                >
                  <ListItemIcon>
                    <EditRounded fontSize="small" />
                  </ListItemIcon>
                  Edit profile
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    setProfileAnchor(null);
                    router.push(
                      session.role === DemoRole.CREATOR
                        ? "/workspace/profile"
                        : "/workspace/settings",
                    );
                  }}
                >
                  <ListItemIcon>
                    <ManageAccountsRounded fontSize="small" />
                  </ListItemIcon>
                  Account settings
                </MenuItem>
                <Divider />
                <MenuItem
                  onClick={() => {
                    setProfileAnchor(null);
                    void signOut();
                  }}
                >
                  <ListItemIcon>
                    <LogoutRounded fontSize="small" />
                  </ListItemIcon>
                  Sign out
                </MenuItem>
              </Menu>
            </Stack>
          </Box>

          <Box component="main" className="workspace-content">
            {logoutError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                Sign out could not reach the server. Your session is still
                active; try again.
              </Alert>
            )}
            {children}
          </Box>
        </Box>

        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          className="mobile-navigation"
        >
          <Box sx={{ width: 280 }}>
            <Stack
              direction="row"
              spacing={1.2}
              alignItems="center"
              className="sidebar-brand"
            >
              <Box className="brand-symbol">c</Box>
              <Typography variant="h6" sx={{ fontWeight: 850 }}>
                credence
              </Typography>
            </Stack>
            {renderNavigation(true)}
          </Box>
        </Drawer>
      </Box>
    </SessionContext.Provider>
  );
}
