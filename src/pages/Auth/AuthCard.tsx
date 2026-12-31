import type { ReactNode } from "react";
import { Card, Separator, Text } from "@misty-ui/desktop";

interface AuthCardProps {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function AuthCard({
  title,
  children,
  footer,
}: AuthCardProps) {
  return (
    <Card className="w-full gap-5 border border-charcoal-border px-(--ui-page-inset) py-5 sm:px-6 sm:py-6">
      {title ? (
        <Text as="h2" wrap size="title" weight="semibold" tone="bright">
          {title}
        </Text>
      ) : null}

      <div>{children}</div>

      {footer ? (
        <>
          <Separator />
          <div className="flex items-center justify-center">{footer}</div>
        </>
      ) : null}
    </Card>
  );
}
