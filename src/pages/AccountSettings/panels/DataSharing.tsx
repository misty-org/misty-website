import { useEffect, useState } from "react";

import { FieldError, PaneLoading, SettingsRow, Switch } from "@misty-ui/desktop";

import {
  fetchAccountSettings,
  updateAccountSettings,
  type AccountSettingsResponse,
} from "../api";
import { ErrorRow } from "../components/SettingsRows";

const PREFERENCES: {
  key: keyof AccountSettingsResponse;
  label: string;
  description: string;
}[] = [
  {
    key: "email_updates_enabled",
    label: "Product update emails",
    description:
      "Occasional notes about new features. Security email is always sent.",
  },
  {
    key: "analytics_enabled",
    label: "Anonymous usage analytics",
    description:
      "Aggregate feature usage only — never file names or file contents.",
  },
  {
    key: "error_reporting_enabled",
    label: "Anonymous crash reports",
    description: "Stack traces when something fails, so we can fix it.",
  },
];

export function DataSharing() {
  const [settings, setSettings] = useState<AccountSettingsResponse | null>(null);
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    void fetchAccountSettings()
      .then((loaded) => {
        if (active) setSettings(loaded);
      })
      .catch((error) => {
        if (!active) return;
        setLoadError(
          error instanceof Error
            ? error.message
            : "Could not load your preferences.",
        );
      });
    return () => {
      active = false;
    };
  }, []);

  async function toggle(key: keyof AccountSettingsResponse, value: boolean) {
    if (!settings) return;
    const previous = settings;
    const next = { ...settings, [key]: value };
    setSettings(next);
    setSaving(true);
    setSaveError("");
    try {
      await updateAccountSettings(next);
    } catch (error) {
      setSettings(previous);
      setSaveError(
        error instanceof Error
          ? error.message
          : "Could not save your preferences.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (loadError) {
    return <ErrorRow title="Preferences are unavailable" message={loadError} />;
  }

  if (!settings) {
    return <PaneLoading label="Preferences" inline />;
  }

  const privacyMode = !settings.analytics_enabled && !settings.error_reporting_enabled;

  async function togglePrivacyMode(enabled: boolean) {
    if (!settings) return;
    const previous = settings;
    const next = {
      ...settings,
      analytics_enabled: !enabled,
      error_reporting_enabled: !enabled,
    };
    setSettings(next);
    setSaving(true);
    setSaveError("");
    try {
      await updateAccountSettings(next);
    } catch (error) {
      setSettings(previous);
      setSaveError(
        error instanceof Error
          ? error.message
          : "Could not save your preferences.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <SettingsRow
        label="Privacy mode"
        description={
          privacyMode
            ? "On — anonymous usage analytics and crash reports are turned off."
            : "Turn off anonymous usage analytics and crash reports with one switch."
        }
      >
        <Switch
          checked={privacyMode}
          disabled={saving}
          aria-label="Privacy mode"
          onCheckedChange={(value) => void togglePrivacyMode(value)}
        />
      </SettingsRow>
      {PREFERENCES.map((preference) => (
        <SettingsRow
          key={preference.key}
          label={preference.label}
          description={preference.description}
        >
          <Switch
            checked={settings[preference.key]}
            disabled={saving}
            aria-label={preference.label}
            onCheckedChange={(value) => void toggle(preference.key, value)}
          />
        </SettingsRow>
      ))}
      {saveError ? (
        <FieldError message={<span role="status">{saveError}</span>} className="px-(--ui-row-inset) pb-1" />
      ) : null}
    </>
  );
}
