import type { ReactNode } from "react";

import { cn, Text } from "@misty-ui/desktop";

export function PageHeader({
  title,
  action,
  className,
}: {
  title: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "grid gap-8 pb-12 md:grid-cols-[1fr_auto] md:items-end",
        className,
      )}
    >
      <Text as="h1" bare tone="bright" className="max-w-3xl marketing-heading">
        {title}
      </Text>
      {action ? <div>{action}</div> : null}
    </header>
  );
}
