# Monitora

Monitoring système local : des scripts shell collectent des métriques
(process, CPU, mémoire, disque), les stockent dans PostgreSQL, et une
application Next.js les affiche.

## Architecture

- `collector/` — conteneur bash qui exécute les scripts de collecte
- `db/` — service PostgreSQL (schéma chargé depuis `db/init/`)
- `web/` — application Next.js (API routes + dashboard React)

## Prérequis

- Docker et Docker Compose

## Setup

```bash
docker compose up -d --build
```

## Services

| Service     | URL / port              |
|-------------|--------------------------|
| web         | http://localhost:3010    |
| db          | localhost:5432 (user/pass/db: `monitora`) |
| collector   | pas de port exposé       |

## Arrêter

```bash
docker compose down
```
