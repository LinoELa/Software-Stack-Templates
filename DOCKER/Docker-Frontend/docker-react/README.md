# docker-react

Template Docker para React dentro de `DOCKER/Docker-Frontend`, siguiendo el mismo patrón usado en backend pero adaptado al stack local de `FRONTEND/React`.

## Incluye

- App React + Vite autocontenida
- `Dockerfile` multistage
- `docker-compose.yml`
- `nginx.conf`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

Disponible en `http://localhost:8080/`.
