import type { ReactNode } from "react";

import { ErrorState, RowItem, SettingsRow, SettingsSection, Text } from "@misty-ui/desktop";

export function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return <SettingsSection title={title}>{children}</SettingsSection>;
}

export function Row({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <SettingsRow label={label} description={description}>
      <Text bare size="control" tone="default" className="text-right">
        {children}
      </Text>
    </SettingsRow>
  );
}

export function ErrorRow({
  title,
  message,
  onRetry,
}: {
  title: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <RowItem multiline className="py-2">
      <ErrorState
        inline
        title={title}
        line={message}
        action={onRetry ? { label: "Try again", onClick: onRetry, variant: "secondary" } : undefined}
      />
    </RowItem>
  );
}
