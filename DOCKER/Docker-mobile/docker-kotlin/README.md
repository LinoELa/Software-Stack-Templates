# docker-kotlin

Template Docker para el proyecto Android Kotlin dentro de `DOCKER/Docker-mobile`. Este template prepara un entorno de build Android dentro del contenedor.

## Incluye

- Proyecto Android Kotlin autocontenido
- `Dockerfile` con Gradle + Android SDK
- `docker-compose.yml`
- `.dockerignore`

## Uso rápido

```bash
docker compose run --rm kotlin
```

Para tests unitarios:

```bash
docker compose run --rm kotlin gradle --no-daemon test
```
