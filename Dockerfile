# Build and validate the static documentation site.
FROM python:3.13-alpine AS docs-build
WORKDIR /src
RUN apk add --no-cache git
COPY requirements-docs.txt .
RUN pip install --no-cache-dir -r requirements-docs.txt
COPY . .
ARG REQUIRE_GIT_DATES=false
RUN mkdocs build --strict \
    && REQUIRE_GIT_DATES=$REQUIRE_GIT_DATES python scripts/add-page-freshness.py site \
    && REQUIRE_GIT_DATES=$REQUIRE_GIT_DATES python scripts/test-docs-site.py site \
    && python scripts/test-mermaid.py docs

# Serve only the generated HTML and static assets.
FROM node:26-alpine AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=docs-build --chown=node:node /src/site ./site
COPY --chown=node:node server.js ./server.js
COPY --from=docs-build /src/scripts/test-server.mjs /tmp/test-server.mjs
RUN node --check server.js && node /tmp/test-server.mjs
USER node
EXPOSE 3000
CMD ["node", "server.js"]
