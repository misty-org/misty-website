import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from "vitest";

vi.mock("@/lib/api_base", () => ({ apiBase: "/api" }));

import { CLOUD_HOST } from "@/lib/site";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import SignIn from "@/pages/SignIn";

function renderAt(entry: string) {
  const router = createMemoryRouter(
    [
      { path: "/signin", element: <SignIn /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
    { initialEntries: [entry] },
  );
  render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
  return router;
}

function answer(status: number, body: object) {
  const fetch = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(() =>
    Promise.resolve(
      new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json" },
      }),
    ),
  );
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("forgot password page", () => {
  function ask() {
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "maya@misty.dev" } });
    fireEvent.click(screen.getByRole("button", { name: "Email me a link" }));
  }

  it("opens from sign-in", async () => {
    const router = renderAt("/signin");
    fireEvent.click(screen.getByRole("link", { name: "Forgot password?" }));
    await waitFor(() => expect(router.state.location.pathname).toBe("/forgot-password"));
  });

  it("asks for the email and never says whether it has an account", async () => {
    const fetch = answer(202, { status: "check_email" });
    renderAt("/forgot-password");
    ask();
    expect(await screen.findByRole("status")).toHaveTextContent("If maya@misty.dev has a Misty account");
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe("/api/auth/forgot-password");
    expect(init?.body).toBe(JSON.stringify({ email: "maya@misty.dev" }));
  });

  it("passes on that a server without email needs its operator", async () => {
    answer(403, { code: "password_reset_unavailable", message: "Only whoever runs it can reset your password." });
    renderAt("/forgot-password");
    ask();
    expect(await screen.findByRole("alert")).toHaveTextContent("whoever runs it");
    expect(screen.getByRole("button", { name: "Email me a link" })).toBeEnabled();
  });
});

describe("reset password page", () => {
  let submit: MockInstance<HTMLFormElement["submit"]>;

  beforeEach(() => {
    submit = vi.spyOn(HTMLFormElement.prototype, "submit").mockImplementation(() => {});
  });

  function choose(password: string) {
    fireEvent.change(screen.getByLabelText("New password"), { target: { value: password } });
    fireEvent.click(screen.getByRole("button", { name: "Change password" }));
  }

  it("changes the password on this site's own server, then offers sign-in", async () => {
    const fetch = answer(200, { status: "reset" });
    const router = renderAt(`/reset-password#server=${CLOUD_HOST}&token=abc`);
    await waitFor(() => expect(router.state.location.hash).toBe(""));

    choose("a brand new passphrase");

    expect(await screen.findByRole("status")).toHaveTextContent("Your password is changed");
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/signin");
    const [url, init] = fetch.mock.calls[0];
    expect(url).toBe("/api/auth/reset-password");
    expect(init?.body).toBe(JSON.stringify({ token: "abc", password: "a brand new passphrase" }));
    expect(submit).not.toHaveBeenCalled();
  });

  it("checks the password rules before sending anything", () => {
    const fetch = answer(200, { status: "reset" });
    renderAt(`/reset-password#server=${CLOUD_HOST}&token=abc`);
    choose("short");
    expect(screen.getByText("Use at least 8 characters.")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
    expect(submit).not.toHaveBeenCalled();
  });

  it("keeps the form when the server refuses the password", async () => {
    answer(400, { code: "breached_password", message: "this password has appeared in a data breach" });
    renderAt(`/reset-password#server=${CLOUD_HOST}&token=abc`);
    choose("a brand new passphrase");
    expect(await screen.findByText(/data breach/)).toBeInTheDocument();
    expect(screen.getByLabelText("New password")).toBeEnabled();
  });

  it("offers a new link when this one has expired", async () => {
    answer(400, { code: "expired", message: "This link has expired" });
    renderAt(`/reset-password#server=${CLOUD_HOST}&token=abc`);
    choose("a brand new passphrase");
    expect(await screen.findByRole("status")).toHaveTextContent("This link has expired or was already used");
    expect(screen.getByRole("link", { name: "Get a new link" })).toHaveAttribute("href", "/forgot-password");
  });

  it("posts the form to the server in the link when someone else runs it", () => {
    const fetch = answer(200, {});
    renderAt("/reset-password#server=misty.example.com&token=abc");
    const form = document.querySelector("form")!;
    expect(form).toHaveAttribute("action", "https://misty.example.com/v1/auth/reset-password");
    expect(form).toHaveAttribute("method", "post");
    expect(screen.getByText("This changes your password on misty.example.com.")).toBeInTheDocument();
    choose("a brand new passphrase");
    expect(Object.fromEntries(new FormData(form))).toEqual({ token: "abc", password: "a brand new passphrase" });
    expect(submit).toHaveBeenCalledTimes(1);
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    ["reset", "Your password is changed"],
    ["expired", "This link has expired or was already used"],
    ["weak_password", "That password is too weak"],
    ["breached_password", "appeared in a data breach"],
    ["failed", "Misty couldn't change your password"],
  ])("shows the result %s from someone else's server without this site's links", (result, text) => {
    renderAt(`/reset-password?result=${result}`);
    expect(screen.getByRole("status")).toHaveTextContent(text);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("says when the link is incomplete", () => {
    renderAt("/reset-password#server=misty.example.com");
    expect(screen.getByText(/This link isn't complete/)).toBeInTheDocument();
  });
});
