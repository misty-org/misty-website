import { useEffect, useState } from "react";
import { useParams } from "react-router";

import { SiteLink } from "@/components/SiteLink";
import { Button, PaneLoading, Text } from "@misty-ui/desktop";
import { apiBase } from "@/lib/apiBase";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";
import AuthSteps, { type AuthStep } from "../Auth/AuthSteps";

const STEPS: AuthStep[] = [
  {
    text: "Create your free Misty account.",
    action: (
      <Button variant="primary" padding="roomy" asChild>
        <SiteLink to="/register">Create account</SiteLink>
      </Button>
    ),
  },
  {
    text: "Download Misty and install it on your computer.",
    action: (
      <Button padding="roomy" asChild>
        <SiteLink to="/download">Download</SiteLink>
      </Button>
    ),
  },
];

async function fetchInviter(code: string): Promise<string | null> {
  try {
    const response = await fetch(`${apiBase}/invites/${encodeURIComponent(code)}`);
    if (!response.ok) return null;
    return ((await response.json()) as { name: string }).name;
  } catch {
    return null;
  }
}

export default function Invite() {
  const { code = "" } = useParams();
  const [inviter, setInviter] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let current = true;
    void fetchInviter(code).then((name) => {
      if (current) setInviter(name);
    });
    return () => {
      current = false;
    };
  }, [code]);

  const title =
    inviter === undefined ? (
      <PaneLoading label="Loading who invited you" row />
    ) : inviter ? (
      `${inviter} invited you to Misty`
    ) : (
      "You're invited to Misty"
    );

  return (
    <AuthShell title={title} wide>
      <AuthCard
        footer={
          <Text wrap size="meta" tone="muted" className="text-center text-pretty">
            Misty is one shared workspace where people and agents collaborate. It&apos;s free and open
            source.
          </Text>
        }
      >
        <AuthSteps steps={STEPS} />
      </AuthCard>
    </AuthShell>
  );
}
