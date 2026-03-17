# docker-flutter

Template Docker para Flutter dentro de `DOCKER/Docker-mobile`. En este caso Docker funciona como entorno SDK para tareas como `pub get`, análisis y tests, no como emulador móvil.

## Incluye

- Starter Flutter autocontenido
- `Dockerfile`
- `entrypoint.sh`
- `docker-compose.yml`
- `.dockerignore`

## Uso rápido

```bash
docker compose run --rm flutter
```

También puedes lanzar otros comandos:

```bash
docker compose run --rm flutter flutter analyze
docker compose run --rm flutter flutter test
```
