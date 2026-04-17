# syntax=docker/dockerfile:1
# Build stage (Bun for fast dependency install & build)
FROM oven/bun:alpine AS builder

WORKDIR /app

# Install Sharp dependencies for Alpine + Node.js (Bun has memory issues with Sharp)
RUN apk add --no-cache \
    build-base \
    g++ \
    cairo-dev \
    jpeg-dev \
    pango-dev \
    giflib-dev \
    librsvg-dev \
    vips-dev \
    nodejs \
    npm

# Copy package files and patches
COPY package.json bun.lock ./
COPY patches ./patches

# Install dependencies
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

RUN rm -rf .next

# Build arguments for environment variables
ARG NEXT_PUBLIC_API_ROOT
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_WEBSOCKET_URL
ARG NEXT_PUBLIC_SOCKET_URL
ARG NEXT_PUBLIC_DOMAIN
ARG NEXT_PUBLIC_WEBSITE_HOSTNAME
ARG NEXT_PUBLIC_FINGERPRINT_KEY
ARG NEXT_PUBLIC_IS_STAGING
ARG NEXT_PUBLIC_TELEGRAM_BOT_ID
ARG NEXT_PUBLIC_GOOGLE_CLIENT_ID
ARG NEXT_PUBLIC_INTERCOM_APP_ID
ARG NEXT_PUBLIC_AMPLITUDE_API_KEY
ARG NEXT_PUBLIC_BUILD_ID
ARG NEXT_PUBLIC_CDN_BASE
ARG WAF_BYPASS_SECRET

# S3-compatible storage build arguments for image optimization
ARG S3_ENDPOINT
ARG S3_REGION
ARG S3_ACCESS_KEY_ID
ARG S3_SECRET_ACCESS_KEY
ARG S3_BUCKET_NAME
ARG S3_FORCE_PATH_STYLE

# Images to process (comma-separated paths from CI/CD, empty = skip optimization)
ARG IMAGES_TO_PROCESS=""

# Set environment variables for build
ENV NEXT_PUBLIC_API_ROOT=$NEXT_PUBLIC_API_ROOT
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_WEBSOCKET_URL=$NEXT_PUBLIC_WEBSOCKET_URL
ENV NEXT_PUBLIC_SOCKET_URL=$NEXT_PUBLIC_SOCKET_URL
ENV NEXT_PUBLIC_DOMAIN=$NEXT_PUBLIC_DOMAIN
ENV NEXT_PUBLIC_WEBSITE_HOSTNAME=$NEXT_PUBLIC_WEBSITE_HOSTNAME
ENV NEXT_PUBLIC_FINGERPRINT_KEY=$NEXT_PUBLIC_FINGERPRINT_KEY
ENV NEXT_PUBLIC_IS_STAGING=$NEXT_PUBLIC_IS_STAGING
ENV NEXT_PUBLIC_TELEGRAM_BOT_ID=$NEXT_PUBLIC_TELEGRAM_BOT_ID
ENV NEXT_PUBLIC_GOOGLE_CLIENT_ID=$NEXT_PUBLIC_GOOGLE_CLIENT_ID
ENV NEXT_PUBLIC_INTERCOM_APP_ID=$NEXT_PUBLIC_INTERCOM_APP_ID
ENV NEXT_PUBLIC_BUILD_ID=$NEXT_PUBLIC_BUILD_ID
ENV NEXT_PUBLIC_CDN_BASE=$NEXT_PUBLIC_CDN_BASE
ENV WAF_BYPASS_SECRET=$WAF_BYPASS_SECRET
ENV NEXT_PUBLIC_AMPLITUDE_API_KEY=$NEXT_PUBLIC_AMPLITUDE_API_KEY

# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# S3-compatible storage environment variables for image optimization
ENV S3_ENDPOINT=$S3_ENDPOINT
ENV S3_REGION=$S3_REGION
ENV S3_ACCESS_KEY_ID=$S3_ACCESS_KEY_ID
ENV S3_SECRET_ACCESS_KEY=$S3_SECRET_ACCESS_KEY
ENV S3_BUCKET_NAME=$S3_BUCKET_NAME
ENV S3_FORCE_PATH_STYLE=$S3_FORCE_PATH_STYLE

# Optimize and upload images to R2
RUN if [ -n "$IMAGES_TO_PROCESS" ]; then \
    echo "Processing images: $IMAGES_TO_PROCESS" && \
    IMAGES_TO_PROCESS="$IMAGES_TO_PROCESS" npx tsx scripts/optimize-images.ts --force && \
    npx tsx scripts/upload-to-r2.ts; \
    else \
    echo "No images to process, skipping optimization"; \
    fi

# Build the application
RUN bun run build

# Production stage (Bun for runtime)
FROM oven/bun:alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Copy necessary files from builder
COPY --from=builder /app/next.config.ts ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/tailwind.config.js ./
COPY --from=builder /app/postcss.config.js ./
COPY --from=builder /app/messages ./messages

# Install tini for proper signal handling
RUN apk add --no-cache tini

EXPOSE 3000

ENTRYPOINT ["/sbin/tini", "--"]
CMD ["bun", "server.js"]
