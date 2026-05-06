# Vercel Preview Workflow

Target workflow:

```text
local workspace -> GitHub repo -> QA Gate (GitHub Actions) -> Vercel Preview/Production
```

## One-Time Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Login and link project if needed:

   ```bash
   npm run vercel:login
   npm run vercel:link
   ```

3. In Vercel dashboard, import the GitHub repo:

   ```text
   https://github.com/Apinkgo/projectA4I
   ```

4. Use these Vercel defaults unless the dashboard already detects them:

   ```text
   Framework Preset: Next.js
   Build Command: npm run build
   Install Command: npm install
   Development Command: npm run dev
   Output Directory: .next
   ```

## Preview Deployment Flow

1. Commit local changes.

2. Push to a non-production branch:

   ```bash
   git checkout -b preview/<feature-name>
   git push -u origin preview/<feature-name>
   ```

3. Vercel creates a Preview Deployment from that GitHub branch.

4. Open the Preview URL from the Vercel dashboard or GitHub deployment check.

## QA Gate (Required)

This repository now has a GitHub Actions smoke gate:

```text
.github/workflows/e2e-smoke-gate.yml
```

The workflow runs these automated checks on PR to `main` and on push to `main`:

```text
npm run test:e2e:smoke
```

That command executes the two regression specs:

```text
tests/e2e/simulation-checkout-flow.spec.ts
tests/e2e/scan-tracking-flow.spec.ts
```

Recommended repository policy:

1. Enable branch protection on `main`.
2. Require the `E2E Smoke Gate / smoke-e2e` status check to pass before merge.
3. Keep Vercel auto-deploy from `main` enabled.

## Production Deployment Flow

Push or merge to `main` after preview is accepted and the QA gate is green:

```bash
git checkout main
git merge preview/<feature-name>
git push origin main
```

## CLI Notes

The CLI is installed locally in this repo, so use:

```bash
npx vercel --version
```

Direct CLI deploy is available with:

```bash
npm run vercel:deploy
```

But for this project, prefer GitHub-triggered deployments so the source of truth remains:

```text
local -> GitHub -> QA Gate -> Vercel
```
