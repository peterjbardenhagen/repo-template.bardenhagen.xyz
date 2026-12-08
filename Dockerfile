# Build and validate the static documentation site.
FROM python:3.13-alpine AS docs-build
WORKDIR /src
RUN apk add --no-cache git nodejs npm
COPY requirements-docs.txt .
RUN pip install --no-cache-dir -r requirements-docs.txt
COPY . .
# Pin the Mermaid parser to the same version used by the browser renderer.
RUN npm install --prefix /src --no-save --no-audit --no-fund mermaid@12.0.0
ARG REQUIRE_GIT_DATES=false
RUN mkdocs build --strict \
    && REQUIRE_GIT_DATES=$REQUIRE_GIT_DATES python scripts/add-page-freshness.py site \
    && REQUIRE_GIT_DATES=$REQUIRE_GIT_DATES python scripts/test-docs-site.py site \
    && node scripts/test-mermaid.mjs

# Serve only the generated HTML and static assets.
FROM node:26-alpine AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=docs-build --chown=node:node /src/site ./site
COPY --chown=node:node server.js ./server.js
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
