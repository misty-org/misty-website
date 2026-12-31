import { useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router";
import { Menu, X } from "lucide-react";

import { useAuth } from "@/AuthContext";
import { BrandLogo } from "@/components/brand/BrandLogo";
import NavbarSocials from "./NavbarSocials";
import ThemeToggle from "./ThemeToggle";
import {
  Collapsible,
  CollapsibleTrigger,
  DocsCrumb,
  FramedBar,
  IconButton,
  Separator,
  Surface,
  Text,
} from "@misty-ui/desktop";
import { toInitials } from "@/lib/format";
import { useUserStore } from "@/store/userStore";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import { resourceLinks } from "./navLinks";
import { SiteLink } from "@/components/SiteLink";
import { DocsNavbarControls } from "@/pages/Docs";
import { isDocsPath } from "@/lib/site";
import { avatarOutline } from "@/lib/avatarDecoration";
import { avatarUrl } from "@/pages/AccountSettings/api";

export default function Navbar({
  onOpenSettings,
}: {
  onOpenSettings: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { user, sessionReady, logout } = useAuth();
  const me = useUserStore((state) => state.me);

  const displayName = me?.username ?? user?.name ?? "";
  const initials = displayName
    ? toInitials(displayName)
    : (user?.email?.[0]?.toUpperCase() ?? "?");
  const picture = me?.avatar_version ? avatarUrl(me.avatar_version) : undefined;
  const outline = avatarOutline(me?.avatar_decoration);
  const resourcesActive = resourceLinks.some(({ to }) =>
    location.pathname.startsWith(to),
  );

  const navigation = (
    <Collapsible open={mobileOpen} onOpenChange={setMobileOpen} asChild>
      <nav
        aria-label="Primary navigation"
        data-floating={!isDocsPath(location.pathname)}
        className="site-pinned-navbar pointer-events-none fixed inset-x-0 z-(--stack-pane-top) flex justify-center px-[var(--site-gutter)]"
      >
        {sessionReady ? (
          <div
            className="pointer-events-auto w-full"
            style={{ maxWidth: "var(--site-content-max)" }}
          >
            <Surface
              tone="card"
              radius="xl"
              className="site-navbar-bar overflow-hidden border border-charcoal-border"
            >
              <FramedBar
                start={
                  <div className="flex min-w-0 items-center gap-(--ui-row-gap)">
                    <div className="flex min-w-0 items-center gap-(--ui-row-gap)">
                      <DocsCrumb asChild flush>
                        <SiteLink
                          to="/"
                          trail
                          onClick={() => setMobileOpen(false)}
                          aria-label="Misty home"
                        >
                          <BrandLogo className="size-5" />
                          <span>Misty</span>
                        </SiteLink>
                      </DocsCrumb>
                      {isDocsPath(location.pathname) ? (
                        <>
                          <Text bare size="page" tone="muted" aria-hidden="true">
                            /
                          </Text>
                          <DocsCrumb asChild>
                            <SiteLink to="/docs" trail onClick={() => setMobileOpen(false)}>
                              Docs
                            </SiteLink>
                          </DocsCrumb>
                          <Text bare size="page" tone="muted" aria-hidden="true">
                            /
                          </Text>
                          <DocsNavbarControls />
                        </>
                      ) : null}
                    </div>
                    <Separator orientation="vertical" className="mx-1 hidden h-4 md:block" />
                    <NavbarSocials />
                  </div>
                }
              >
                <DesktopNav
                  currentPath={location.pathname}
                  initials={initials}
                  picture={picture}
                  outline={outline}
                  resourcesActive={resourcesActive}
                  signedIn={Boolean(user)}
                  onOpenSettings={onOpenSettings}
                  onSignOut={() => logout()}
                />

                <div className="flex items-center gap-(--ui-control-gap) md:hidden">
                  <ThemeToggle />
                  <CollapsibleTrigger asChild>
                    <IconButton
                      label={
                        mobileOpen
                          ? "Close navigation menu"
                          : "Open navigation menu"
                      }
                      aria-controls="mobile-navigation"
                    >
                      {mobileOpen ? (
                        <X aria-hidden="true" />
                      ) : (
                        <Menu aria-hidden="true" />
                      )}
                    </IconButton>
                  </CollapsibleTrigger>
                </div>
              </FramedBar>

              <MobileNav
                currentPath={location.pathname}
                signedIn={Boolean(user)}
                onClose={() => setMobileOpen(false)}
                onOpenSettings={onOpenSettings}
                onSignOut={() => logout()}
              />
            </Surface>
          </div>
        ) : null}
      </nav>
    </Collapsible>
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="h-[calc(var(--site-nav-height)+env(safe-area-inset-top,0px))] shrink-0"
      />
      {createPortal(navigation, document.body)}
    </>
  );
}
