import type { ReactNode } from "react";
import { NavLink } from "react-router";
import {
  InlineLink,
  Surface,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
} from "@misty-ui/desktop";

import { PageHeader, PublicPage } from "@/components/marketing";
import { legalInfo } from "./legalInfo";

export type LegalSectionDef = {
  id: string;
  title: string;
  inShort?: string;
  body: ReactNode;
};

export default function LegalPage({
  title,
  lastUpdated = legalInfo.lastUpdated,
  highlights,
  intro,
  sections,
}: {
  title: string;
  lastUpdated?: string;
  highlights?: ReactNode[];
  intro?: ReactNode;
  sections: LegalSectionDef[];
}) {
  return (
    <PublicPage>
      <PageHeader title={title} />

      <div className="max-w-3xl">
        <Text wrap size="body" tone="muted">
          Last updated {lastUpdated}
        </Text>

        {intro ? <div className="mt-8 grid gap-4">{intro}</div> : null}

        {highlights?.length ? (
          <Surface
            as="section"
            tone="card"
            radius="xl"
            aria-labelledby="legal-short-version"
            className="mt-10 border border-charcoal-border p-(--ui-page-inset) sm:p-6"
          >
            <Text
              as="h2"
              bare
              id="legal-short-version"
              size="page"
              weight="medium"
              tone="bright"
            >
              The short version
            </Text>
            <ul className="mt-3 grid list-disc gap-2 pl-5 text-body text-cream-muted marker:text-cream-muted/60">
              {highlights.map((highlight, index) => (
                <li key={index}>{highlight}</li>
              ))}
            </ul>
          </Surface>
        ) : null}

        <nav aria-labelledby="legal-contents" className="mt-10">
          <Text as="h2" bare id="legal-contents" size="page" weight="medium" tone="bright">
            Contents
          </Text>
          <ol className="mt-3 grid gap-1.5 text-body text-cream-muted sm:grid-cols-2 sm:gap-x-8">
            {sections.map((section, index) => (
              <li key={section.id}>
                <InlineLink asChild className="no-underline hover:underline">
                  <a href={`#${section.id}`}>
                    {index + 1}. {section.title}
                  </a>
                </InlineLink>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 grid gap-12">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-24"
            >
              <Text
                as="h2"
                wrap
                id={`${section.id}-heading`}
                size="title"
                weight="semibold"
                tone="bright"
              >
                {index + 1}. {section.title}
              </Text>
              {section.inShort ? (
                <Text wrap size="body" tone="default" className="mt-3">
                  <Text bare weight="medium" tone="bright">
                    In short:
                  </Text>{" "}
                  {section.inShort}
                </Text>
              ) : null}
              <div className="mt-4 grid gap-4 text-body text-cream-muted">
                {section.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PublicPage>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid list-disc gap-2 pl-5 marker:text-cream-muted/60">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function LegalSubheading({ children }: { children: ReactNode }) {
  return (
    <Text as="h3" wrap size="page" weight="medium" tone="bright" className="pt-2">
      {children}
    </Text>
  );
}

export function LegalLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  if (to.startsWith("/")) {
    return (
      <InlineLink asChild className="text-cream-bright">
        <NavLink to={to}>{children}</NavLink>
      </InlineLink>
    );
  }
  const external = /^https?:\/\//i.test(to);
  return (
    <InlineLink asChild className="text-cream-bright">
      <a
        href={to}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    </InlineLink>
  );
}

export function LegalEmail({ address }: { address: string }) {
  return <LegalLink to={`mailto:${address}`}>{address}</LegalLink>;
}

export function LegalTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div
      className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0"
      role="region"
      aria-label={columns.join(", ")}
      tabIndex={0}
    >
      <Table unwrapped className="min-w-[32rem]">
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column} scope="col">
                {column}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, rowIndex) => (
            <TableRow key={rowIndex} className="align-top">
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex} className="h-auto py-2">
                  {cell}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
