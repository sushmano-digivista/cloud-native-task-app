
# Stage 1: Install production dependencies
FROM node:22-alpine AS dependencies

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev --no-audit --no-fund


# Stage 2: Production runtime
FROM node:22-alpine AS runtime

ENV NODE_ENV=production

WORKDIR /app

# Update Alpine security packages and remove npm
RUN apk upgrade --no-cache \
    && rm -rf /usr/local/lib/node_modules/npm \
              /usr/local/bin/npm \
              /usr/local/bin/npx

# Copy only production dependencies
COPY --from=dependencies --chown=node:node /app/node_modules ./node_modules

# Copy application source code
COPY --chown=node:node src/ ./src/

# Run as non-root user
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]
