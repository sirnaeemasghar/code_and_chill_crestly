# Crestly

This local project runs the public Crestly preview, using its original browser bundles, styles, font, photos, seeded planner data, and animations. The compiled application lives in `public/crestly`. The original React and TypeScript source files belong to the template download.

[![Live Website](https://img.shields.io/badge/Live%20Website-Open%20Crestly-blue?style=for-the-badge)](https://sirnaeemasghar.github.io/code_and_chill_crestly/crestly/)

## Credits & Disclaimer

**This is not my original design.** I wrote my own recreation code for Crestly as a learning and showcase project, using the original Code and Chill preview as a reference. The original design and product belong to Code and Chill. This repository also includes published frontend bundles as described below; I do not claim authorship of those third-party components.

- **Original Creator:** All credit for the original design and product goes to **Code and Chill**. If you would like to purchase the complete original source code, please visit their official website: [https://codeandchill.store/](https://codeandchill.store/).
- **Disclaimer:** I am **not** the original creator of Crestly. I saw this project and tried to recreate the website for learning and personal exploration. No copyright infringement is intended; all rights and ownership of the original work remain with the original creator.
- **Repository:** If this recreation looks good or suits your needs, feel free to download the source code from this GitHub repository — and if you found it helpful, please hit the **Star** button!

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
