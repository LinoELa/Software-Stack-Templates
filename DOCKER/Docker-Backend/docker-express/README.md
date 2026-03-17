# docker-express

Template Docker para Express dentro de `DOCKER/Docker-Backend`, inspirado en la estructura del ejemplo `expressjs` del repositorio `devopshobbies/docker-templates`, pero adaptado al stack local de este repo.

## Incluye

- API Express completa basada en `BACKEND/Express`
- `Dockerfile` listo para producción
- `docker-compose.yml` para levantar el contenedor rápido
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

La API queda disponible en:

- `http://localhost:3000/`
- `http://localhost:3000/health`
- `http://localhost:3000/api/v1/memos`

## Scripts

```bash
npm run docker:build
npm run docker:up
npm run docker:down
```
