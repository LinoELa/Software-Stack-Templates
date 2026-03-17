# docker-nestjs

Template Docker para NestJS dentro de `DOCKER/Docker-Backend`, siguiendo el mismo patrón usado en `docker-express` pero adaptado al stack local de `BACKEND/Nestjs`.

## Incluye

- API NestJS completa basada en `BACKEND/Nestjs`
- `Dockerfile` multistage
- `docker-compose.yml`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

La API queda disponible en:

- `http://localhost:3000/health`
- `http://localhost:3000/api/v1/memos`

## Scripts

```bash
npm run docker:build
npm run docker:up
npm run docker:down
```
