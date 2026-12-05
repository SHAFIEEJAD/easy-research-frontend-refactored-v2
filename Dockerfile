FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY public/ /srv/
ENV BACKEND_UPSTREAM=backend:8000
USER 65532:65532
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
ENTRYPOINT ["caddy"]
CMD ["run","--config","/etc/caddy/Caddyfile","--adapter","caddyfile"]
