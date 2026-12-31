import { IconButton } from "@misty-ui/desktop";

import { socialLinks } from "@/components/layout/Footer/footerLinks";

export default function NavbarSocials() {
  return (
    <div
      aria-label="Misty social links"
      className="hidden items-center gap-(--ui-control-gap) md:flex"
    >
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <IconButton key={label} asChild label={`Misty on ${label}`}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" />
          </a>
        </IconButton>
      ))}
    </div>
  );
}
