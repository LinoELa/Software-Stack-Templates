# docker-springboot

Template Docker para Spring Boot dentro de `DOCKER/Docker-Backend`, siguiendo el mismo patrón usado en `docker-express` pero adaptado al stack local de `BACKEND/SpringBoot`.

## Incluye

- API Spring Boot completa basada en `BACKEND/SpringBoot`
- `Dockerfile` con build Maven multistage
- `docker-compose.yml`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

La API queda disponible en:

- `http://localhost:8080/health`
- `http://localhost:8080/actuator/health`
- `http://localhost:8080/api/v1/memos`
