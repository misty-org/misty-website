import { useState } from "react";

import { Button, ButtonStack, Mark, Separator, Text } from "@misty-ui/desktop";

import { beginGoogleSignIn } from "./api";

export default function GoogleSignInButton({
  returnTo,
  disabled,
  onError,
}: {
  returnTo: string | null;
  disabled?: boolean;
  onError: (message: string) => void;
}) {
  const [starting, setStarting] = useState(false);

  async function start() {
    onError("");
    setStarting(true);
    try {
      await beginGoogleSignIn(returnTo);
    } catch (err) {
      onError(err instanceof Error ? err.message : "Could not sign in with Google.");
      setStarting(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Text bare size="meta" tone="muted" as="div" className="flex items-center gap-3" aria-hidden="true">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </Text>
      <ButtonStack>
        <Button
          padding="roomy"
          disabled={disabled || starting}
          aria-busy={starting}
          icon={<Mark of="google-logo" aria-hidden />}
          onClick={() => void start()}
        >
          Continue with Google
        </Button>
      </ButtonStack>
    </div>
  );
}
