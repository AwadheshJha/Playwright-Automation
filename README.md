# playwright-ts-automation-framework

> Enterprise-grade E2E & API test automation framework — **Playwright + TypeScript**

[![Playwright Tests](https://github.com/awadhesh-jha/playwright-ts-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/awadhesh-jha/playwright-ts-automation-framework/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)
![Playwright](https://img.shields.io/badge/Playwright-1.44-green?logo=playwright)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

---

## Features

- **Page Object Model** with a shared `BasePage` for common helpers
- **Custom fixtures** — pre-wired page objects injected into every spec
- **Shared auth state** — login runs once, session reused across all workers
- **Cross-browser** — Chromium, Firefox, WebKit, Mobile Chrome
- **API testing** — typed `APIClient` wrapper around Playwright's `APIRequestContext`
- **Sharded CI** — 4-shard parallel regression on GitHub Actions
- **Allure + HTML reports** — merged after shard runs, uploaded as artifacts
- **Slack notifications** on `main` branch failures

---

## Project Structure

```
playwright-ts-automation-framework/
├── src/
│   ├── pages/          # Page Object classes (BasePage, LoginPage, …)
│   ├── fixtures/       # Extended test object with PO fixtures
│   ├── utils/          # APIClient, helpers
│   └── data/           # Test data & constants
├── tests/
│   ├── auth.setup.ts   # Runs once — saves auth state
│   ├── e2e/            # UI end-to-end specs
│   └── api/            # API specs (Playwright APIRequestContext)
├── .github/workflows/
│   └── playwright.yml  # CI: lint → smoke → regression (sharded) → report
├── playwright.config.ts
├── tsconfig.json
└── .env.example
```

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Install

```bash
git clone https://github.com/awadhesh-jha/playwright-ts-automation-framework.git
cd playwright-ts-automation-framework
npm ci
npx playwright install --with-deps
```

### Configure environment

```bash
cp .env.example .env.staging
# Edit .env.staging with your app URLs and credentials
```

### Run tests

```bash
# All tests (headless)
npm test

# Smoke suite only
npm run test:smoke

# Single browser
npm run test:chrome

# Headed mode (for debugging)
npm run test:headed

# Interactive UI mode
npm run test:ui

# API tests only
npm run test:api

# View last HTML report
npm run test:report
```

---

## CI/CD Pipeline

```
push / PR → quality-gates (lint + tsc)
              └─► smoke (chromium + firefox)
                    └─► regression shards [1/4] [2/4] [3/4] [4/4]
                              └─► merge-reports → upload artifact
                                       └─► slack notify (on failure, main only)
```

Secrets required in GitHub repo settings:

| Secret | Purpose |
|---|---|
| `STAGING_BASE_URL` | App base URL |
| `STAGING_API_URL` | API base URL |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Admin test user |
| `USER_EMAIL` / `USER_PASSWORD` | Standard test user |
| `SLACK_WEBHOOK_URL` | Failure notifications |

---

## Author

**Awadhesh Jha** — Senior QA Automation Engineer  
[LinkedIn](https://linkedin.com/in/awadhesh-jha) · [Portfolio](https://awadhesh-jha.github.io)
