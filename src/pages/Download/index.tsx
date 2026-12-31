import { Download as DownloadIcon } from "lucide-react";
import { useState } from "react";
import {
  Badge,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Disclosure,
  DisclosureButton,
  InlineLink,
  ListCard,
  ListRow,
  PaneLoading,
  Prose,
  RowGroup,
  RowItem,
  Surface,
  Text,
} from "@misty-ui/desktop";

import { PublicPage } from "@/components/marketing";
import { AppleMark, GithubMark, WindowsMark, type MarkIcon } from "@/components/brand/SocialMarks";
import { RELEASES_URL } from "@/lib/site";
import { useReleases, type PlatformName, type Release } from "./releases";

const PLATFORMS: { name: PlatformName; icon: MarkIcon; supported: boolean }[] = [
  { name: "macOS", icon: AppleMark, supported: true },
  { name: "Windows", icon: WindowsMark, supported: false },
];

const releaseDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

function PlatformCard({
  platform,
  release,
}: {
  platform: (typeof PLATFORMS)[number];
  release?: Release;
}) {
  const { name, icon: Icon, supported } = platform;
  const builds = release?.builds.filter((build) => build.platform === name) ?? [];
  return (
    <Surface
      as="section"
      tone="card"
      radius="xl"
      className="grid content-start gap-2 border border-charcoal-border p-(--ui-card-inset)"
    >
      <Text
        bare
        as="h3"
        size="control"
        weight="medium"
        tone="bright"
        className="flex items-center gap-(--ui-row-gap) px-(--ui-row-inset) pt-1"
      >
        <Icon aria-hidden="true" />
        {name}
      </Text>
      {builds.length > 0 ? (
        <ListCard>
          {builds.map((build) => (
            <li key={build.href}>
              <ListRow
                label={build.architecture || name}
                href={build.href}
                aria-label={`Download Misty ${release!.version} for ${name}${build.architecture ? `, ${build.architecture}` : ""} (${build.packageType})`}
                trailing={
                  <span className="flex items-center gap-(--ui-row-gap)">
                    <Text bare size="meta" tone="muted">
                      {build.size} {build.packageType}
                    </Text>
                    <DownloadIcon aria-hidden="true" className="text-cream-muted" />
                  </span>
                }
              />
            </li>
          ))}
        </ListCard>
      ) : (
        <RowGroup>
          <RowItem>
            <Text size="control" tone="muted">
              {supported && release ? "Not in this release" : "Coming soon"}
            </Text>
          </RowItem>
        </RowGroup>
      )}
    </Surface>
  );
}

function ReleaseNotes({ release }: { release: Release }) {
  const [open, setOpen] = useState(false);
  if (!release.notesHtml) {
    return (
      <InlineLink asChild className="mt-4 inline-flex text-control">
        <a href={release.notesUrl} target="_blank" rel="noopener noreferrer">
          View on GitHub
        </a>
      </InlineLink>
    );
  }
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-4">
      <CollapsibleTrigger asChild>
        <DisclosureButton open={open}>Release notes</DisclosureButton>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <Prose size="body" className="mt-3 max-w-3xl">
          <div dangerouslySetInnerHTML={{ __html: release.notesHtml }} />
        </Prose>
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function Download() {
  const releases = useReleases();

  return (
    <PublicPage>
      <Text as="h1" bare tone="bright" className="block pb-10 text-center marketing-heading">
        Download
      </Text>

      {releases.status === "loading" ? (
        <PaneLoading label="Loading releases" inline />
      ) : releases.status === "none" ? (
        <RowGroup>
          <Disclosure title="No releases yet" defaultOpen>
            <div className="grid gap-4 md:grid-cols-2">
              {PLATFORMS.map((platform) => (
                <PlatformCard key={platform.name} platform={platform} />
              ))}
            </div>
          </Disclosure>
        </RowGroup>
      ) : releases.status === "failed" ? (
        <div className="flex justify-center pt-5">
          <Button asChild padding="roomy" icon={GithubMark}>
            <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer">
              Releases on GitHub
            </a>
          </Button>
        </div>
      ) : (
        <RowGroup>
          {releases.releases.map((release) => (
            <Disclosure
              key={release.version}
              defaultOpen={release === releases.latest}
              title={
                <span className="flex items-center gap-3">
                  <Text bare size="title" tone="bright">
                    {release.version}
                  </Text>
                  {release === releases.latest ? <Badge variant="outline">Latest</Badge> : null}
                  {release.prerelease ? <Badge variant="outline">Pre-release</Badge> : null}
                  {release.publishedAt ? (
                    <Text bare size="control" tone="muted" className="ml-auto font-normal">
                      {releaseDate.format(release.publishedAt)}
                    </Text>
                  ) : null}
                </span>
              }
            >
              <div className="grid gap-4 md:grid-cols-2">
                {PLATFORMS.map((platform) => (
                  <PlatformCard key={platform.name} platform={platform} release={release} />
                ))}
              </div>
              <ReleaseNotes release={release} />
            </Disclosure>
          ))}
        </RowGroup>
      )}
    </PublicPage>
  );
}
