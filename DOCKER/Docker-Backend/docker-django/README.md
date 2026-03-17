# docker-django

Template Docker para Django dentro de `DOCKER/Docker-Backend`, siguiendo el mismo patrón usado en `docker-express` pero adaptado al stack local de `BACKEND/Django`.

## Incluye

- API Django completa basada en `BACKEND/Django`
- `Dockerfile`
- `entrypoint.sh` con migraciones automáticas
- `docker-compose.yml`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

La API queda disponible en:

- `http://localhost:8000/`
- `http://localhost:8000/health/`
- `http://localhost:8000/api/v1/memos/`
