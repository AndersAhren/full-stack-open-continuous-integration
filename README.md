# Full Stack Open CI/CD

[![Deployment pipeline](https://github.com/AndersAhren/full-stack-open-continuous-integration/actions/workflows/pipeline.yml/badge.svg)](https://github.com/AndersAhren/full-stack-open-continuous-integration/actions/workflows/pipeline.yml)
[![Periodic health check](https://github.com/AndersAhren/full-stack-open-continuous-integration/actions/workflows/health-check.yml/badge.svg)](https://github.com/AndersAhren/full-stack-open-continuous-integration/actions/workflows/health-check.yml)

This repository contains the Pokédex and CI/CD configuration for the Full Stack Open Continuous Integration course.

## Links

- [Deployed Pokédex](https://andersahren.github.io/full-stack-open-continuous-integration/)
- [Exercise repository](https://github.com/AndersAhren/full-stack-open-continuous-integration)

## Pipeline

The deployment pipeline runs linting, component tests, a production build, and Playwright end-to-end tests for pushes and pull requests. Successful pushes to `main` deploy to GitHub Pages and receive a patch-version tag. A commit containing `#skip` skips deployment and tagging.

The `main` branch requires the Quality checks and End-to-end tests status checks to pass before changes can be merged.

The app is also ready for Render deployment through `render.yaml`. Add a `RENDER_DEPLOY_HOOK` repository secret to trigger Render after a successful Pages deployment. Add a `DISCORD_WEBHOOK` secret to enable success and failure notifications.

The production Express server exposes:

- `GET /health` for cloud-provider health checks
- `GET /version` for identifying the deployed version

## Commands

```bash
npm install
npm start
npm run lint
npm test
npm run test:e2e
npm run build
npm run start-prod
```
