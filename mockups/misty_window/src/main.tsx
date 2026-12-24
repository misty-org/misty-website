import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { TooltipProvider } from "@misty/ui/overlays/Tooltip";
import "./site.css";
import { usePath } from "./route";
import { Footer, Nav } from "./Nav";
import { Home } from "./Home";
import { DocsPages } from "./Docs";

export type Mode = "dark" | "light";

function App() {
  const path = usePath();
  const [mode, setMode] = useState<Mode>(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      if (root.dataset.theme !== mode) root.dataset.theme = mode;
      root.classList.toggle("dark", mode === "dark");
    };
    apply();
    // The page that shows this mockup may set a theme of its own. Dark stays the default here.
    const watch = new MutationObserver(apply);
    watch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    try {
      localStorage.setItem("misty-mode", mode);
    } catch {}
    return () => watch.disconnect();
  }, [mode]);
  const docs = path.startsWith("/docs");
  return (
    <TooltipProvider>
      <Nav docs={docs} mode={mode} onMode={() => setMode(mode === "dark" ? "light" : "dark")} />
      {docs ? (
        <DocsPages path={path} />
      ) : (
        <>
          <Home />
          <Footer />
        </>
      )}
    </TooltipProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
