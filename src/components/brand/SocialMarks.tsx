import type { ComponentType, SVGProps } from "react";
import { cn } from "@misty-ui/desktop";

import paths from "./socialMarks.json";

export type MarkIcon = ComponentType<SVGProps<SVGSVGElement>>;

function mark(d: string): MarkIcon {
  return function Mark({ className, ...props }) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={cn("size-(--ui-icon) shrink-0", className)}
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };
}

export const GithubMark = mark(paths.GithubMark);
export const XMark = mark(paths.XMark);
export const DiscordMark = mark(paths.DiscordMark);
export const AppleMark = mark(paths.AppleMark);
export const WindowsMark = mark(paths.WindowsMark);
