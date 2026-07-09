FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
    bash \
    procps \
    coreutils \
    postgresql-client \
    jq \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY scripts/ ./scripts/
RUN chmod +x ./scripts/*.sh 2>/dev/null || true

# Placeholder entrypoint until the monitoring loop script lands (Epic 2)
CMD ["tail", "-f", "/dev/null"]
