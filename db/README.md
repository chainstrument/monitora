# PostgreSQL service

Uses the official `postgres` image directly (no custom Dockerfile needed).

Any `.sql` file placed in `init/` is executed automatically by the official
image on first container startup (empty data volume). The actual schema
(tables `metrics`, `processes`, `thresholds`) is added in Epic 3.
