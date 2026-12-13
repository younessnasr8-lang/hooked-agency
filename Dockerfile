# Hooked Agency — image de production (Next.js standalone + Payload)
# Les migrations de base de données sont appliquées automatiquement au démarrage (prodMigrations).

FROM node:22.23.5-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# Le build n’a pas besoin de la base : toutes les pages sont rendues à la demande (ISR).
ARG NEXT_PUBLIC_SITE_URL=https://hookeddigitalagency.com
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
# Les en-têtes de sécurité sont figés au build : la CSP appliquée (ou en rapport seul) se choisit ici.
ARG CSP_ENFORCE=false
ENV CSP_ENFORCE=$CSP_ENFORCE
RUN DATABASE_URL=postgres://build:build@127.0.0.1:5432/build PAYLOAD_SECRET=build-only npm run build

FROM base AS runner
ARG APP_VERSION=dev
ENV APP_VERSION=$APP_VERSION
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Outils d'exploitation (définition du mot de passe administrateur sur le serveur) : lecture seule
COPY --from=builder /app/deploy/coolify/ops ./ops
# Médias uploadés dans le CMS : à monter sur un volume persistant.
RUN mkdir -p /app/media /app/private-proofs /app/.next/cache && chown -R nextjs:nodejs /app/media /app/private-proofs /app/.next
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz >/dev/null || exit 1
CMD ["node", "server.js"]
