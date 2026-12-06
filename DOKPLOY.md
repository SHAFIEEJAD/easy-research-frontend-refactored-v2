# Single VPS deployment

Use a Dokploy Docker Compose service connected to this repository on main, with compose.yaml at the root. Use Compose, not Swarm. Enable Isolated Deployments. Configure only frontend, container port 8080, with a DNS name pointing at your VPS and HTTPS via Traefik. No host port mappings. Use a staging domain with access protection first.

## Environment

Set these in Dokploy. Restrict dashboard and Docker access. Never commit them or print the rendered configuration.

| Name | Value |
|---|---|
| APP_URL | Your HTTPS origin |
| APP_KEY | Run `printf 'base64:'; openssl rand -base64 32` privately once. Keep across releases. |
| NLP_SERVICE_SECRET | Run `openssl rand -hex 32` privately |
| CORE_API_KEY | Fresh key authorized for your use |
| AZURE_TRANSLATOR_KEY | Azure Translator single-service F0 key |
| AZURE_TRANSLATOR_REGION | Resource region identifier or global |

Google remains supported by NLP but this Compose file selects Azure. Use the standard public Azure endpoint. Outbound HTTPS and DNS are required. The NLP service generates a private TLS key in temporary storage, shares only the public certificate with Laravel and restarts every 60 days for rotation. Run one replica. Expect a short interruption during restart.

## Release checks

Build all services. The backend and NLP sources are pinned to Git commits. Update both backend build references through the shared YAML anchor. Base images and Python dependencies can change between builds. The migrate job must exit 0. All other services should become healthy. Test registration, login, live CORE discovery and Arabic glossary generation. Public article writes are disabled. Keep backend and NLP private. Laravel trusts the immediate proxy, so verify Traefik sanitizes incoming forwarded headers and rate limits use the visitor IP.

Before each update, take a consistent SQLite backup of the database volume using SQLite backup tooling or stop writes before copying. Store encrypted backups off-server, keep APP_KEY separately and test restoration. For rollback use the previous frontend commit and compatible database snapshot. Never delete the database volume during updates.

Before public access, review CORE terms, revoke exposed keys, set quotas, address unsupported Vue/Vuetify dependencies and label sample statistics. Tell visitors that search phrases go to CORE and language detection sends up to 500 characters plus selected glossary terms to Azure. Review registration, data retention and abuse controls.
