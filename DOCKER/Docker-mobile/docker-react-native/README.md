# docker-react-native

Template Docker para React Native dentro de `DOCKER/Docker-mobile`. Este contenedor está pensado para levantar Metro y tareas de tooling, no para emular Android o iOS dentro de Docker.

## Incluye

- Proyecto React Native autocontenido
- `Dockerfile`
- `docker-compose.yml`
- `.dockerignore`
- `.env` y `.env.example`

## Uso rápido

```bash
docker compose up --build
```

Metro queda disponible en `http://localhost:8081/`.
