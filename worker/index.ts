interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const SITE = "https://mistysys.com";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.hostname.startsWith("docs.")) {
      const path = url.pathname.replace(/\/+$/, "");
      return Response.redirect(`${SITE}/docs${path}${url.search}${url.hash}`, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
