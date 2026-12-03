# Crestly

This project provides a local frontend demonstration of Crestly.

[![Live Website](https://img.shields.io/badge/Live%20Website-Open%20Crestly-blue?style=for-the-badge)](https://sirnaeemasghar.github.io/code_and_chill_crestly/crestly/)

## Credits & Disclaimer

This is an unofficial, independently developed frontend recreation created for learning and demonstration. I wrote the recreation code using the publicly accessible website as a visual reference. I do not claim ownership of the original design, branding, or third-party materials.

The original design inspiration is credited to [Code and Chill](https://codeandchill.store/). This project is not affiliated with, endorsed by, or an official release of Code and Chill. For the official template, visit the original creator's website.

Any rights in third-party materials remain with their respective owners. Public access to this repository does not grant permission to reuse third-party materials. Please ensure you have the necessary permissions before reuse or redistribution.

## Run locally

Use Node.js 20 or newer. The project has no packages to install.

```sh
npm run dev
```

Open [Crestly](http://127.0.0.1:5173/crestly/). To choose a different port, run `PORT=5174 npm run dev`.

## Sign in and out

The first visit opens the seeded demo. Open Elif Demir’s account menu and choose **Sign out** to view the sign-in screen. Use the demo email `elif@crestly.app` and password `sunrise-2026` to sign in.

The demo stores its session, settings, and planner data in the browser. Password recovery is a demo interaction.

## Build

Run `npm run build` to copy the static site to `dist`. Use `npm run preview` to serve that build locally. On static hosts, serve existing assets as files and rewrite Crestly routes such as `/crestly/planner/week` to `/crestly/index.html`. The build includes a `_redirects` file for hosts that support it.

## GitHub Pages

Select **GitHub Actions** under **Settings → Pages**. The Pages workflow deploys every push to `main` and passes the Pages URL prefix to the build. Built-in screen URLs can be opened directly, and Pages' fallback loads the app for links to individual items.
