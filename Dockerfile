# syntax=docker/dockerfile:1

# Multi-stage build for the Next.js standalone server (next.config.ts sets output: "standalone").
FROM node:26-alpine AS base
ENV NEXT_TELEMETRY_DISABLED=1

# 1. Install dependencies from the lockfile.
FROM base AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN npm ci

# 2. Build. SITE_URL is baked into metadata, the sitemap and social cards at build time.
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# public/ can be empty, and git doesn't track empty folders.
RUN mkdir -p public
ARG SITE_URL=https://andrews.software
ENV SITE_URL=$SITE_URL
RUN npm run build

# 3. Run: only the standalone server, static assets and public/.
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
