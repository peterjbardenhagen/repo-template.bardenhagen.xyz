# Build the documentation as a real static website.
FROM python:3.13-alpine AS docs-build
WORKDIR /src
RUN apk add --no-cache git
COPY requirements-docs.txt .
RUN pip install --no-cache-dir -r requirements-docs.txt
COPY . .
RUN mkdocs build --strict && python scripts/test-docs-site.py site

# Serve the generated HTML with a small, hardened Node.js server.
FROM node:26-alpine AS runtime
ENV NODE_ENV=production PORT=3000
WORKDIR /app
COPY --from=docs-build --chown=node:node /src/site ./site
COPY --chown=node:node server.js ./server.js
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
