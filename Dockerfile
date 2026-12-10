FROM node:22-alpine
WORKDIR /app
COPY cli/bin/archray-mcp.mjs ./cli/bin/archray-mcp.mjs
COPY LICENSE NOTICE ./
USER node
ENTRYPOINT ["node", "/app/cli/bin/archray-mcp.mjs"]
