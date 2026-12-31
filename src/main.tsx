import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { NoticeViewport, TooltipProvider } from "@misty-ui/desktop";

import { router } from "./Router";
import "./site.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TooltipProvider>
      <RouterProvider router={router} />
      <NoticeViewport />
    </TooltipProvider>
  </StrictMode>
);
