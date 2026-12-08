# Prefer: personal website

A personal project with one owner.

## Git setup

- This project uses the GitHub account `daniels710` only.
- Do not use `gh` here.
- The remote must use the SSH alias `git@github-personal:daniels710/<repo>.git`.
- `user.name` and `user.email` are set in this repo only (`git config --local`). Never change global Git or `gh` settings from this project.
- Do not copy code, assets or config from other repositories.

## Branches

- `main` is the live site.
- `dev` is where all day-to-day work happens.

## Phrases

- **"save my progress"**: check that the branch is `dev`, the remote uses `github-personal` and the local identity is set. Then commit and `git push origin dev`.
- **"publish"**: save first, then give the owner the link `https://github.com/daniels710/<repo>/compare/main...dev` so they can open and merge the pull request in the browser.

If a check fails, stop and say so.

## Rules

- Never push to `main`. The one exception is the first push of a new repository, which the owner runs themselves.
- Never force push.
- Never commit secrets or `.env` files. The repository may be public.

## Site

- Merging into `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`).
- Astro. Preview with the `site` configuration in `.claude/launch.json`.
- Page text for all four languages is in `src/data/site.json`; images are in `public/media/`.
- Home page text is in `src/data/home.js`. Its project specs, and the product specs in `src/data/products.js`, are invented samples; keep `SPECS_ARE_SAMPLES` true until the client replaces them.

## Not set up yet

- Contact form delivery
