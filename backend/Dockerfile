# ============================================================
# Dockerfile — Backend Node.js (Multi-stage build)
# ============================================================

# ── Stage 1: Dependências ─────────────────────────────────────
FROM node:20-alpine AS deps
WORKDIR /app

# Instala dependências nativas necessárias (bcrypt, etc.)
RUN apk add --no-cache python3 make g++

COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# ── Stage 2: Desenvolvimento ──────────────────────────────────
FROM node:20-alpine AS development
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "dev"]

# ── Stage 3: Produção (imagem mínima) ─────────────────────────
FROM node:20-alpine AS production
WORKDIR /app

# Cria usuário não-root para segurança (OWASP)
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Cria diretório de logs
RUN mkdir -p /app/logs && chown nodejs:nodejs /app/logs

# Copia apenas o necessário
COPY --from=deps --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --chown=nodejs:nodejs . .

USER nodejs

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD wget -qO- http://localhost:4000/api/health || exit 1

CMD ["node", "src/server.js"]
