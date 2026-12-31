import { lazy, Suspense } from "react";
import { useLocation, useNavigate } from "react-router";
import { PaneLoading } from "@misty-ui/desktop";

const DocsSite = lazy(() => import("@/docs/DocsSite").then((module) => ({ default: module.DocsSite })));
const DocsNavControls = lazy(() =>
  import("@/docs/DocsSite").then((module) => ({ default: module.DocsNavControls })),
);

const componentStyles = () => import("./components.css");

const docsRoute = (pathname: string) => pathname.replace(/^\/docs(?=\/|$)/, "").replace(/^\/+|\/+$/g, "");

export default function Docs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <div className="mt-[calc(2px-1rem)]">
      <Suspense fallback={<PaneLoading label="Loading the docs" what="the docs" />}>
        <DocsSite
          route={docsRoute(pathname)}
          onNavigate={(route) => navigate(route ? `/docs/${route}` : "/docs")}
          top="calc(var(--site-nav-height) - 1rem + 2px)"
          bar={false}
          gutter="var(--site-gutter)"
          maxWidth="var(--site-container-max)"
          componentStyles={componentStyles}
        />
      </Suspense>
    </div>
  );
}

export function DocsNavbarControls() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return (
    <Suspense fallback={null}>
      <DocsNavControls route={docsRoute(pathname)} onNavigate={(route) => navigate(route ? `/docs/${route}` : "/docs")} />
    </Suspense>
  );
}
