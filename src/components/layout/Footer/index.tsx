import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button, cn, InlineLink, Surface, Text } from "@misty-ui/desktop";
import { columns, legalLinks, socialLinks } from "./footerLinks";
import { SiteLink } from "@/components/SiteLink";

function FooterColumns() {
  return (
    <>
      {columns.map((column) => (
        <nav
          key={column.label}
          aria-label={`${column.label} footer links`}
          className="flex flex-col items-start gap-0.5"
        >
          <Text
            as="h2"
            bare
            size="control"
            weight="medium"
            tone="muted"
            className="mb-1 px-(--ui-control-inset)"
          >
            {column.label}
          </Text>
          {column.links.map((link) => (
            <Button key={link.text} asChild variant="quiet" justify="start">
              {link.external ? (
                <a href={link.to} target="_blank" rel="noopener noreferrer">
                  {link.text}
                </a>
              ) : (
                <SiteLink to={link.to}>{link.text}</SiteLink>
              )}
            </Button>
          ))}
        </nav>
      ))}
    </>
  );
}

function FooterSocials() {
  return (
    <div className="mt-4 flex flex-col items-start gap-0.5">
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <Button key={label} asChild variant="quiet" justify="start" icon={Icon}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            {label}
          </a>
        </Button>
      ))}
    </div>
  );
}

function FooterBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, rgb(0 0 0 / 0.4), rgb(0 0 0 / 1) 70%, rgb(0 0 0 / 0.85))",
        maskImage:
          "linear-gradient(to bottom, rgb(0 0 0 / 0.4), rgb(0 0 0 / 1) 70%, rgb(0 0 0 / 0.85))",
      }}
    >
      <span
        className="whitespace-nowrap font-bold uppercase leading-none tracking-[0.06em]"
        style={{
          fontSize: "clamp(5.5rem, 26vw, 21.5rem)",
          color: "color-mix(in oklch, var(--misty-theme-text-bright) 7.5%, transparent)",
        }}
      >
        MISTY
      </span>
    </div>
  );
}

export default function Footer({ className }: { className?: string } = {}) {
  return (
    <Surface
      as="footer"
      tone="page"
      className={cn(
        "relative z-10 overflow-hidden border-t border-charcoal-border",
        className,
      )}
    >
      <FooterBackdrop />
      <div className="site-container relative z-10 py-6">
        <div className="grid gap-y-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-12 lg:gap-x-20">
          <div>
            <SiteLink
              to="/"
              aria-label="Misty footer"
              className="inline-flex w-fit items-center gap-(--ui-row-gap) px-(--ui-control-inset) text-title font-semibold tracking-[-0.035em] text-cream-bright"
            >
              <BrandLogo />
              <span>Misty</span>
            </SiteLink>
            <FooterSocials />
          </div>

          <div className="grid grid-cols-2 gap-x-12 sm:gap-x-20 lg:gap-x-24">
            <FooterColumns />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2 pt-3 text-center sm:flex-row sm:justify-center sm:gap-x-8">
          <Text bare size="meta" tone="muted">
            &copy; {new Date().getFullYear()} Misty. All rights reserved.
          </Text>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1"
          >
            {legalLinks.map((link) => (
              <InlineLink key={link.to} asChild className="text-meta text-cream no-underline hover:underline">
                <SiteLink to={link.to}>{link.text}</SiteLink>
              </InlineLink>
            ))}
          </nav>
        </div>
      </div>
    </Surface>
  );
}
