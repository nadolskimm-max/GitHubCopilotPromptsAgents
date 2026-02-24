Wieloetapowy build. Etap `builder`: obraz node:20-alpine, kopia package*.json, `npm ci`, kopia source, `npm run build`. Etap `runner`: obraz node:20-alpine, kopia node_modules (tylko production: `npm ci --omit=dev`), kopia dist/, kopia prompts/ i catalog.json. Użytkownik `node` (non-root). Entrypoint: `node dist/cli/index.js`.

    FROM node:20-alpine AS builder
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci
    COPY tsconfig.json ./
    COPY src/ src/
    RUN npm run build

    FROM node:20-alpine AS runner
    WORKDIR /app
    COPY package*.json ./
    RUN npm ci --omit=dev && npm cache clean --force
    COPY --from=builder /app/dist dist/
    COPY prompts/ prompts/
    COPY catalog.json ./
    USER node
    ENTRYPOINT ["node", "dist/cli/index.js"]
