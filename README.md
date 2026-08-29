# Brewery Finder — React Frontend

React + Vite frontend for the Brewery Finder app. Talks to the Express API in the companion `brewery-finder-backend` repo.

## Prerequisites

- [Node.js](https://nodejs.org/) v24 (or compatible)
- Backend API running locally (see backend README)

## Local development

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment (optional)

Copy `.env.example` to `.env` if you need a non-default API URL:

```env
VITE_API_BASE_URL=http://localhost:9002/api
```

Local dev defaults to `http://localhost:9002/api` if unset.

### 3. Start the dev server

```bash
npm run dev
```

App runs at [http://localhost:5173](http://localhost:5173).

Make sure the backend is up (`npm run dev` in `brewery-finder-backend`).

## Available scripts

| Script | Command | Description |
|--------|---------|-------------|
| `dev` | `vite` | Dev server with HMR |
| `build` | `vite build` | Production build → `dist/` |
| `lint` | `eslint .` | ESLint |
| `test:run` | `vitest run` | Component tests |
| `test:coverage` | `vitest run --coverage` | Tests with coverage |
| `test:e2e` | `vitest run --config vitest.e2e.config.js` | Puppeteer E2E (needs dev servers running) |

## AWS Deployment (Module 24)

This repo deploys to **Amazon S3** (static website hosting) via GitHub Actions when you push a semver tag (e.g. `1.0.0`).

**Deploy the backend first** — you need the ALB DNS name before setting `VITE_API_BASE_URL`.

### GitHub Secrets (this repo)

Settings → Secrets and variables → Actions:

| Secret | Example | Notes |
|--------|---------|-------|
| `AWS_ACCESS_KEY_ID` | `AKIA...` | IAM user with S3 permissions |
| `AWS_SECRET_ACCESS_KEY` | `...` | |
| `AWS_REGION` | `us-east-1` | Must match bucket region |
| `AWS_S3_BUCKET` | `brewery-finder-prod` | Bucket name only |
| `VITE_API_BASE_URL` | `http://brewery-finder-api-1234567890.us-east-1.elb.amazonaws.com/api` | Default ALB DNS + `/api` from backend deploy |

Set `VITE_API_BASE_URL` **after** the backend is live and you have copied the ALB DNS name from the AWS console.

### One-time AWS setup (frontend)

1. Create an **S3 bucket** (globally unique name, e.g. `brewery-finder-prod`).
2. Enable **Static website hosting**:
   - Index document: `index.html`
   - Error document: `index.html` (SPA client-side routing)
3. Add a bucket policy allowing public read on objects.
4. Note your website URL:
   ```
   http://<AWS_S3_BUCKET>.s3-website-<AWS_REGION>.amazonaws.com
   ```
5. Tell the backend: set `FRONTEND_ORIGIN` on the ECS task to that URL (see backend README).

### Deploy this repo

**Prerequisites:** Backend deployed, `VITE_API_BASE_URL` secret set.

```bash
git checkout module_24
git tag 1.0.0
git push origin module_24
git push origin 1.0.0
```

GitHub Actions will lint, test, build (with `VITE_API_BASE_URL` baked in), and sync `dist/` to S3.

### After deploy — open the app

```
http://<AWS_S3_BUCKET>.s3-website-<AWS_REGION>.amazonaws.com
```

Search for a city to confirm the frontend reaches the API through the ALB.

### CI/CD workflow

| Trigger | What runs |
|---------|-----------|
| Push or PR to any branch | Lint + tests with coverage |
| Push tag `*.*.*` (e.g. `1.0.0`) | Tests → build → deploy to S3 |

Workflow file: `.github/workflows/ci.yml`

### New releases

```bash
git tag 1.0.1
git push origin 1.0.1
```

Re-tag whenever the frontend changes. If the ALB DNS never changes, you only set `VITE_API_BASE_URL` once.

## Full stack deploy order

1. **Backend** — push tag → get ALB DNS from AWS console
2. **Secrets** — set `VITE_API_BASE_URL` in this repo; set `FRONTEND_ORIGIN` on ECS task
3. **Frontend** — push tag → open S3 website URL

See `MODULE_24_WALKTHROUGH.md` in the parent `module_11` folder for the instructor checklist.
