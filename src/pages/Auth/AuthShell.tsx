import type { ReactNode } from "react";
import { cn, Text } from "@misty-ui/desktop";

interface AuthShellProps {
  title: ReactNode;
  children: ReactNode;
  wide?: boolean;
}

export default function AuthShell({ title, children, wide }: AuthShellProps) {
  return (
    <section
      aria-labelledby="auth-page-title"
      className="site-container min-h-[calc(100vh-4rem)] pt-8 pb-24 text-cream sm:pt-12"
    >
      <div
        className={cn(
          "mx-auto flex w-full flex-col gap-6",
          wide
            ? "max-w-xl"
            : "max-w-[calc(var(--ui-form-max)+var(--spacing)*14)] [--ui-button-max:100%] [--ui-field-max:100%]",
        )}
      >
        <Text
          as="h1"
          wrap
          id="auth-page-title"
          size="display"
          weight="semibold"
          tone="bright"
          className="text-balance text-center outline-none"
        >
          {title}
        </Text>

        <div className="flex w-full flex-col">{children}</div>
      </div>
    </section>
  );
}
