# ═══════════════════════════════════════════════════
# CloudOps Insight — Production Dockerfile
# Multi-stage build: Node.js builder + nginx runner
#
# WHY multi-stage?
#   Stage 1 (builder): installs all dev dependencies and builds
#   Stage 2 (runner): only copies the tiny dist/ output
#   Result: final image is ~47MB instead of ~1.2GB
# ═══════════════════════════════════════════════════

# ── Stage 1: Build ─────────────────────────────────
FROM node:18-alpine AS builder

# Set working directory inside container
WORKDIR /app

# Copy package files first (Docker layer caching)
# If only source changes (not packages), npm ci is skipped
COPY package*.json ./

# Install dependencies (clean install, faster than npm install)
RUN npm ci --prefer-offline

# Copy all source code
COPY . .

# Build production bundle
RUN npm run build

# ── Stage 2: Serve ─────────────────────────────────
FROM nginx:alpine AS runner

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy our custom nginx config (handles React SPA routing)
COPY nginx.conf /etc/nginx/conf.d/

# Copy built React app from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 (Azure Web App maps this)
EXPOSE 80

# Health check for Azure
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/health || exit 1

# Start nginx in foreground (required for containers)
CMD ["nginx", "-g", "daemon off;"]
