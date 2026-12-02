
# Use Node.js 22 Alpine as the base image
FROM node:22-alpine

# Set the working directory
WORKDIR /app

# Copy package files first for better Docker layer caching
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev

# Copy application source code
COPY src/ ./src/

# Run the application as a non-root user
USER node

# Document the application port
EXPOSE 3000

# Start the application
CMD ["node", "src/server.js"]
