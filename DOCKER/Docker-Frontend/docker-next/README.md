# docker-next

Template Docker para Next.js dentro de `DOCKER/Docker-Frontend`, siguiendo el mismo patrón usado en backend pero adaptado al stack local de `FRONTEND/Next`.

## Incluye

- App Next.js App Router autocontenida
- `Dockerfile` multistage
- `docker-compose.yml`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

Disponible en:

- `http://localhost:3000/`
- `http://localhost:3000/api/health`
