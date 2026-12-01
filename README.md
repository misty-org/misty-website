<p align="center">
  <img src=".github/logo.png" alt="" width="128" />
</p>

<h1 align="center">misty-website</h1>

<p align="center">
  <a href="https://mistysys.com">Website</a> ·
  <a href="https://mistysys.com/docs/contributing/website">Docs</a> ·
  <a href="https://discord.gg/B5WgSw6uX">Discord</a> ·
  <a href="https://github.com/misty-org/misty">Misty app</a>
</p>

The source of [mistysys.com](https://mistysys.com): the marketing pages, pricing, sign-in and account settings,
the legal pages, and the [docs](https://mistysys.com/docs) at `/docs`. It's a Vite and React app built with
[`@misty/ui`](https://github.com/misty-org/misty-ui), served by a Cloudflare Worker. The docs' pages are Markdown
and MDX in [`src/docs/content/`](src/docs/content).

## Run it

```sh
npm install
npm run dev   # http://127.0.0.1:5176
```

Keep misty-ui and misty-sdk checked out beside this repository; the site and its docs read them.
[The website](https://mistysys.com/docs/contributing/website) covers the checks, the API proxy, setup links and
deploying.

## License

[AGPL-3.0-or-later](LICENSE).
