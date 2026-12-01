import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";
import { Link, NavLink } from "react-router";

type SiteLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className"> & {
  to: string;
  end?: boolean;
  trail?: boolean;
  state?: unknown;
  className?: string | ((state: { isActive: boolean }) => string);
  children?: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
};

export function SiteLink({ to, end, trail = false, state, className, ...rest }: SiteLinkProps) {
  if (trail) {
    return (
      <Link
        to={to}
        state={state}
        className={typeof className === "function" ? className({ isActive: false }) : className}
        {...rest}
      />
    );
  }
  return <NavLink to={to} end={end} state={state} className={className} {...rest} />;
}
