FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build && cp src/api/client.mjs dist/api.mjs && cp src/assets/i18n/*.json dist/

FROM alpine:latest
RUN apk upgrade --no-cache && apk add --no-cache nginx ca-certificates
COPY nginx.conf /etc/frontend.conf
COPY start.sh /start.sh
COPY --from=build /app/dist/ /srv/
ENV BACKEND_UPSTREAM=backend:8000
USER 65532:65532
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -q -O /dev/null http://127.0.0.1:8080/health || exit 1
ENTRYPOINT ["sh","/start.sh"]
