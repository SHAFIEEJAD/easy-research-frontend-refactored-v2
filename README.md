# Easy Research Frontend v2

The default UI restores SHAFIEEJAD/easy-research-frontend at 7916dfc, including its Arabic layout, artwork, typography and hover translations. CORE provides abstracts only. The additional public article management interface is available separately at /library.html. Each interface holds its own login in memory. Only the language preference uses local storage.

Docker builds the original Vue 2 and Vuetify 2 components with Vite. Both frameworks are out of support. npm audit flags the Vue template parser and dependent packages. Templates are compiled from trusted source during the build and the browser uses runtime-only Vue. Vuetify requires inline styles. Treat this as a local demo pending framework migration.

## Run with Docker

Build from this directory:

```sh
docker build --pull -t easy-research-frontend .
docker run --rm --name research-ui --read-only --tmpfs /tmp:rw,noexec,nosuid,size=32m --cap-drop=ALL --security-opt=no-new-privileges --network research -p 127.0.0.1:8080:8080 -e BACKEND_UPSTREAM=backend:8000 easy-research-frontend
```

Create the `research` network first and attach the Laravel HTTP server to it with hostname `backend`. Supply a reachable host and port or HTTPS origin for BACKEND_UPSTREAM. Do not include an /api suffix, credentials, or PHP-FPM address. Open http://localhost:8080. For production terminate HTTPS before the frontend and use a trusted private network or verified HTTPS upstream. Rebuild regularly for base-image patches.

## API contract

All browser traffic uses same-origin /api. Register and login consume Laravel's token and user response. Only the Authorization bearer header carries the token. Sign out revokes it on the backend. Refresh drops the local session. Public list uses paginator.data, local details and edits use database id, and CORE search returns external metadata with _id. External search results never use _id as a local article ID. Translation posts JSON with an article string to Laravel and displays the returned article and terms as text. Laravel handles NLP service authentication and provider keys.

The app supports register, login, logout, articles list/show/create/update/delete, CORE search and translation. The client also provides a current-user lookup. The service credentials, old deployment files, persistent token storage and raw HTML article rendering are excluded. Search and NLP need their respective backend configuration. Public article saves are visible to other users.

## Verification

GitHub Actions builds and runs the Docker image with restricted privileges, starts the published Laravel backend on SQLite, and sends requests through the actual proxy using the same JS client as the browser. Provider calls use deterministic fixtures. No live credentials are needed.

Arabic (RTL) is the default. The language menu switches to English (LTR) and remembers the selection across both interfaces. The reports section uses illustrative static figures, not live analytics.

See [Dokploy deployment](DOKPLOY.md) for the three-service setup.
