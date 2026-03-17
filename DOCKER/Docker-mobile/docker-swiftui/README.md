# docker-swiftui

Template Docker para `swiftUI` dentro de `DOCKER/Docker-mobile`.

## Nota importante

SwiftUI depende de Xcode y de macOS, así que no se puede compilar o ejecutar de forma realista dentro de Docker en un host Linux o Windows. Por eso esta carpeta deja una plantilla documental y de workspace, manteniendo la misma convención `docker-*` del repo.

## Incluye

- Código SwiftUI autocontenido
- `Dockerfile`
- `docker-compose.yml`
- `.dockerignore`
