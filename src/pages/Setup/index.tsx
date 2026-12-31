import { useLayoutEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { Button, ButtonStack, InlineLink, Text } from "@misty-ui/desktop";
import { SUPPORT_EMAIL } from "@/lib/site";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";
import { CopyField } from "./CopyField";
import { mistySetupUrl, parseSetupFragment, type SetupLink } from "./setupLink";

type Reading = { kind: "link"; link: SetupLink } | { kind: "empty" } | { kind: "invalid" };

function readFragment(hash: string): Reading {
  if (!hash.replace(/^#/, "").trim()) return { kind: "empty" };
  const link = parseSetupFragment(hash);
  return link ? { kind: "link", link } : { kind: "invalid" };
}

function DownloadButton() {
  return (
    <Button padding="roomy" asChild>
      <a href="/download" target="_blank" rel="noopener">
        Download Misty
      </a>
    </Button>
  );
}

function LinkReady({ link }: { link: SetupLink }) {
  return (
    <AuthCard
      footer={
        <Text wrap size="meta" tone="muted" role="note" className="text-center">
          The key works once and lasts seven days, so treat it like a password. If you close this
          tab, open the link in your email again.
        </Text>
      }
    >
      <div className="grid gap-5">
        <ButtonStack row>
          <DownloadButton />
          <Button variant="primary" padding="roomy" asChild>
            <a href={mistySetupUrl(link)}>Open in Misty</a>
          </Button>
        </ButtonStack>
        <div className="grid gap-4">
          <Text wrap size="body" tone="default">
            If Misty doesn&apos;t open, choose your server in its setup wizard and paste these.
          </Text>
          <CopyField label="Server address" value={link.server} />
          <CopyField label="Setup key" value={link.key} />
        </div>
      </div>
    </AuthCard>
  );
}

function LinkMissing({ invalid }: { invalid: boolean }) {
  return (
    <AuthCard>
      <div className="grid gap-5">
        <div className="grid gap-3">
          <Text wrap size="body" tone="default">
            {invalid
              ? "This setup link isn't complete. It may have been cut off when it was copied."
              : "There's no setup link here."}
          </Text>
          <Text wrap size="body" tone="muted">
            Open the link in your setup email again, or type the server address and setup key from
            the email into Misty&apos;s setup wizard. For a new key, ask whoever runs your server. For
            Misty Cloud, write to{" "}
            <InlineLink asChild>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </InlineLink>
            .
          </Text>
        </div>
        <ButtonStack>
          <DownloadButton />
        </ButtonStack>
      </div>
    </AuthCard>
  );
}

export default function Setup() {
  const location = useLocation();
  const navigate = useNavigate();
  const [reading, setReading] = useState(() => readFragment(location.hash));
  const [readHash, setReadHash] = useState(location.hash);

  if (location.hash && location.hash !== readHash) {
    setReadHash(location.hash);
    setReading(readFragment(location.hash));
  }

  useLayoutEffect(() => {
    if (!location.hash) return;
    navigate(
      { pathname: location.pathname, search: location.search, hash: "" },
      { replace: true, preventScrollReset: true },
    );
  }, [location.hash, location.pathname, location.search, navigate]);

  return (
    <AuthShell title="Set up Misty" wide>
      {reading.kind === "link" ? (
        <LinkReady link={reading.link} />
      ) : (
        <LinkMissing invalid={reading.kind === "invalid"} />
      )}
    </AuthShell>
  );
}
