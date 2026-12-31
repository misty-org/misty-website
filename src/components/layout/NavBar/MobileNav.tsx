import {
  Button,
  ButtonStack,
  CollapsibleContent,
  NavGroupHeading,
  NavList,
  Separator,
  Surface,
} from "@misty-ui/desktop";

import { navItems, resourceLinks, type NavLinkEntry } from "./navLinks";
import { SiteLink } from "@/components/SiteLink";

function MobileNavLink({
  link,
  currentPath,
  onNavigate,
}: {
  link: NavLinkEntry;
  currentPath: string;
  onNavigate: () => void;
}) {
  return (
    <Button
      asChild
      variant="quiet"
      justify="start"
      fill
      data-active={!link.external && currentPath.startsWith(link.to)}
    >
      {link.external ? (
        <a href={link.to} target="_blank" rel="noopener noreferrer" onClick={onNavigate}>
          {link.label}
        </a>
      ) : (
        <SiteLink to={link.to} onClick={onNavigate}>
          {link.label}
        </SiteLink>
      )}
    </Button>
  );
}

export default function MobileNav({
  currentPath,
  signedIn,
  onClose,
  onOpenSettings,
  onSignOut,
}: {
  currentPath: string;
  signedIn: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
  onSignOut: () => void;
}) {
  return (
    <CollapsibleContent id="mobile-navigation" className="md:hidden">
      <Separator />
      <Surface tone="page" className="px-(--ui-page-inset) py-(--ui-page-inset)">
        <NavList className="gap-1">
          {navItems.map((link) => (
            <MobileNavLink
              key={link.to}
              link={link}
              currentPath={currentPath}
              onNavigate={onClose}
            />
          ))}

          <NavGroupHeading name="Resources" tone="page" className="mt-3" />
          {resourceLinks.map((link) => (
            <MobileNavLink
              key={link.to}
              link={link}
              currentPath={currentPath}
              onNavigate={onClose}
            />
          ))}

          {signedIn ? (
            <>
              <Separator className="my-2" />
              <Button
                variant="quiet"
                justify="start"
                fill
                onClick={() => {
                  onClose();
                  onOpenSettings();
                }}
              >
                Settings
              </Button>
              <Button
                variant="quiet"
                justify="start"
                fill
                onClick={() => {
                  onClose();
                  onSignOut();
                }}
              >
                Sign out
              </Button>
            </>
          ) : (
            <ButtonStack className="mt-3 [--ui-button-max:100%]">
              <Button asChild variant="primary" padding="roomy">
                <SiteLink to="/signin" state={{ from: currentPath }} onClick={onClose}>
                  Sign in
                </SiteLink>
              </Button>
            </ButtonStack>
          )}
        </NavList>
      </Surface>
    </CollapsibleContent>
  );
}
