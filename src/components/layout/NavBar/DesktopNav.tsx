import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  MenuItem,
  MenuTrigger,
  Separator,
} from "@misty-ui/desktop";

import AccountMenu from "./AccountMenu";
import ThemeToggle from "./ThemeToggle";
import { navItems, resourceLinks, type NavLinkEntry } from "./navLinks";
import { SiteLink } from "@/components/SiteLink";

function DesktopNavLink({ to, label, currentPath }: NavLinkEntry & { currentPath: string }) {
  return (
    <Button asChild variant="quiet" data-active={currentPath.startsWith(to)}>
      <SiteLink to={to}>{label}</SiteLink>
    </Button>
  );
}

export default function DesktopNav({
  currentPath,
  initials,
  picture,
  outline,
  resourcesActive,
  signedIn,
  onOpenSettings,
  onSignOut,
}: {
  currentPath: string;
  initials: string;
  picture?: string;
  outline?: string;
  resourcesActive: boolean;
  signedIn: boolean;
  onOpenSettings: () => void;
  onSignOut: () => void;
}) {
  const navigate = useNavigate();
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openResources = () => {
    cancelClose();
    setResourcesOpen(true);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setResourcesOpen(false), 100);
  };

  useEffect(
    () => () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    },
    [],
  );

  return (
    <div className="hidden items-center gap-(--ui-control-gap) md:flex">
      {navItems
        .filter(({ external }) => !external)
        .map((item) => (
          <DesktopNavLink key={item.to} {...item} currentPath={currentPath} />
        ))}

      <DropdownMenu open={resourcesOpen} modal={false}>
        <MenuTrigger
          label="Resources"
          chevron={false}
          data-active={resourcesActive}
          onPointerEnter={openResources}
          onPointerLeave={scheduleClose}
          onPointerDown={(event) => event.preventDefault()}
          onClick={(event) => event.preventDefault()}
        />
        <DropdownMenuContent
          align="center"
          sideOffset={8}
          onPointerEnter={openResources}
          onPointerLeave={scheduleClose}
          onCloseAutoFocus={(event) => event.preventDefault()}
        >
          {resourceLinks.map(({ to, label, external }) => (
            <MenuItem
              key={to}
              label={label}
              onSelect={() => {
                setResourcesOpen(false);
                if (external) {
                  window.open(to, "_blank", "noopener,noreferrer");
                  return;
                }
                navigate(to);
              }}
            />
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="mx-1 h-4" />

      <div className="flex items-center gap-(--ui-control-gap)">
        <ThemeToggle />
        {signedIn ? (
          <AccountMenu
            initials={initials}
            picture={picture}
            outline={outline}
            onOpenSettings={onOpenSettings}
            onSignOut={onSignOut}
          />
        ) : (
          <Button asChild variant="primary" padding="roomy">
            <SiteLink to="/signin" state={{ from: currentPath }}>
              Sign in
            </SiteLink>
          </Button>
        )}
      </div>
    </div>
  );
}
