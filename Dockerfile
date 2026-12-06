FROM node:22-bookworm-slim

WORKDIR /app
RUN chown node:node /app
USER node

# API tests do not require browser binaries.
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --include=dev

COPY --chown=node:node playwright.config.ts tsconfig.json ./
COPY --chown=node:node services ./services
COPY --chown=node:node tests ./tests

CMD ["npm", "test"]
