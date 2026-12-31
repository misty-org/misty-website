import { useState } from "react";

import { DesktopSettingsFrame } from "@/components/settings";
import { ErrorState, PaneLoading, WorkspaceOverlay } from "@misty-ui/desktop";
import { AccountPanel } from "./panels/AccountPanel";
import { PrivacyPanel } from "./panels/PrivacyPanel";
import { SubscriptionPanel } from "./panels/SubscriptionPanel";
import { TAB_GROUPS, TABS, type Tab } from "./tabs";
import { useAccountSettings } from "./useAccountSettings";

export function AccountSettingsDialog({
  open,
  onOpenChange,
  tab: controlledTab,
  onTabChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tab?: Tab;
  onTabChange?: (tab: Tab) => void;
}) {
  const [localTab, setLocalTab] = useState<Tab>("account");
  const tab = controlledTab ?? localTab;

  function setTab(next: Tab) {
    setLocalTab(next);
    onTabChange?.(next);
  }
  const {
    me,
    loading,
    loadError,
    renameAccount,
    bumpAvatarVersion,
    finishDeletion,
  } = useAccountSettings({ open, onOpenChange });

  const activeTab = TABS.find((item) => item.id === tab) ?? TABS[0];

  return (
    <WorkspaceOverlay
      open={open}
      onClose={() => onOpenChange(false)}
      ariaLabel="Account settings"
      size="large"
    >
      <DesktopSettingsFrame
        activeId={tab}
        ariaLabel="Account settings"
        groups={TAB_GROUPS}
        navigationLabel="Account settings sections"
        onClose={() => onOpenChange(false)}
        onSelect={setTab}
        title={activeTab.label}
      >
        {tab === "account" ? (
          me ? (
            <AccountPanel
              me={me}
              onUpdated={renameAccount}
              onAvatarUploaded={bumpAvatarVersion}
              onDeleted={finishDeletion}
            />
          ) : loading ? (
            <PaneLoading label="Account details" inline />
          ) : (
            <ErrorState
              inline
              title="Account details are unavailable"
              line={loadError || "Close settings and try again in a moment."}
            />
          )
        ) : null}

        {tab === "subscription" ? (
          <SubscriptionPanel onClose={() => onOpenChange(false)} />
        ) : null}

        {tab === "privacy" ? <PrivacyPanel /> : null}
      </DesktopSettingsFrame>
    </WorkspaceOverlay>
  );
}
