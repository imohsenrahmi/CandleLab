# Deployment guide

## Architecture

This project uses the Next.js App Router and `output: 'export'`. It is a static website: the exported HTML, CSS and JavaScript are in `out/`. There are no server endpoints and no SQLite database in this release.

## Render Static Site

1. Push the project to a GitHub repository.
2. In the Render dashboard select **New + → Static Site**.
3. Connect the GitHub repository and branch `main`.
4. Set:
   - Build command: `npm install && npm run build`
   - Publish directory: `out`
5. Deploy.

`render.yaml` contains a Blueprint definition with these settings.

## Local verification

```bash
npm install
npm run build
npx serve out
```

Open the local URL printed by `serve` and check language switching, themes, learning progress, OHLC validation, replay, quiz feedback, the simulator, and the risk calculator.

## Environment variables

No environment variables are required. `.env.example` is retained to make that explicit.

## When a backend becomes necessary

A future backend would only be justified for features such as user accounts, cross-device synchronization, centralized course administration or shared progress. In that architecture:

- Keep the static frontend and deploy a separate API service.
- Use a persistent disk for SQLite; an ephemeral service filesystem is not suitable for durable SQLite data.
- Add authentication, input validation, rate limiting and database migrations before collecting user data.
- Configure frontend API base URL and CORS deliberately.
- Never add wallet keys or real exchange order execution to this educational simulator.

Those backend features are not part of the present source and are not required for deployment.
