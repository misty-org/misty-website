import { useSyncExternalStore, type ReactNode } from "react";
import { X, type LucideIcon } from "lucide-react";

import {
  FramedBar,
  FramedPage,
  IconButton,
  NavGroupHeading,
  NavList,
  NavRow,
  OverflowFadeText,
  Text,
} from "@misty-ui/desktop";

export interface DesktopSettingsNavEntry<Id extends string = string> {
  id: Id;
  label: string;
  icon: LucideIcon;
}

export interface DesktopSettingsNavGroup<Id extends string = string> {
  label: string;
  items: readonly DesktopSettingsNavEntry<Id>[];
}

interface DesktopSettingsFrameProps<Id extends string> {
  activeId: Id;
  ariaLabel: string;
  children: ReactNode;
  groups: readonly DesktopSettingsNavGroup<Id>[];
  navigationLabel: string;
  onClose: () => void;
  onSelect: (id: Id) => void;
  title: ReactNode;
}

const NARROW = "(max-width: 704px)";

function watchNarrow(changed: () => void) {
  const media = window.matchMedia(NARROW);
  media.addEventListener("change", changed);
  return () => media.removeEventListener("change", changed);
}

export function DesktopSettingsFrame<Id extends string>({
  activeId,
  ariaLabel,
  children,
  groups,
  navigationLabel,
  onClose,
  onSelect,
  title,
}: DesktopSettingsFrameProps<Id>) {
  // Beside the sections a phone has no room left for the settings, so they go in a row on top.
  const narrow = useSyncExternalStore(
    watchNarrow,
    () => window.matchMedia(NARROW).matches,
    () => false,
  );
  const row = (
    <nav aria-label={navigationLabel} className="misty-scrollbar overflow-x-auto px-3 py-1.5">
      <NavList className="flex w-max flex-row gap-1">
        {groups
          .flatMap((group) => group.items)
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavRow
                key={item.id}
                tone="page"
                current={item.id === activeId}
                onClick={() => onSelect(item.id)}
                className="w-auto shrink-0"
              >
                <Icon aria-hidden="true" />
                <span>{item.label}</span>
              </NavRow>
            );
          })}
      </NavList>
    </nav>
  );
  const rail = (
    <Text bare as="div" tone="muted" className="flex min-h-0 flex-1 flex-col pt-2.5 pb-4">
      <nav
        aria-label={navigationLabel}
        className="misty-scrollbar min-h-0 flex-1 space-y-4 overflow-y-auto px-3"
      >
        {groups.map((group) => (
          <div key={group.label} role="group" aria-label={group.label} className="space-y-1">
            <NavGroupHeading name={group.label} tone="page" className="opacity-100" />
            <NavList className="gap-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavRow
                    key={item.id}
                    tone="page"
                    current={item.id === activeId}
                    onClick={() => onSelect(item.id)}
                  >
                    <Icon aria-hidden="true" />
                    <OverflowFadeText>{item.label}</OverflowFadeText>
                  </NavRow>
                );
              })}
            </NavList>
          </div>
        ))}
      </nav>
    </Text>
  );

  return (
    <FramedPage
      autoSaveId="account-settings"
      workMinWidth={240}
      toolbar={narrow ? row : undefined}
      header={
        <FramedBar
          start={
            <div className="flex min-w-0 items-center gap-1">
              <Text as="h1" size="title" weight="semibold" tone="bright" className="min-w-0 pl-3.5">
                {title}
              </Text>
            </div>
          }
        >
          <IconButton label={`Close ${ariaLabel.toLowerCase()}`} onClick={onClose}>
            <X aria-hidden="true" />
          </IconButton>
        </FramedBar>
      }
      start={
        narrow
          ? null
          : {
              id: "sections",
              content: rail,
              label: `Resize ${navigationLabel.toLowerCase()}`,
              width: 248,
              minWidth: 180,
              maxWidth: 320,
              keep: true,
            }
      }
    >
      <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="misty-scrollbar misty-scrollbar-floating mb-3 min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="w-full px-(--ui-page-inset) pt-4 pb-12">{children}</div>
        </div>
      </main>
    </FramedPage>
  );
}
