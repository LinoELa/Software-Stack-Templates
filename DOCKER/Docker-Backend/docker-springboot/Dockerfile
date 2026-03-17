FROM maven:3.9.11-eclipse-temurin-21 AS builder

WORKDIR /opt/src

COPY pom.xml ./
COPY src ./src

RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre-alpine

WORKDIR /opt/src

RUN apk add --no-cache wget

COPY --from=builder /opt/src/target/*.jar app.jar

ENV PORT=8080
ENV API_PREFIX=/api/v1
ENV LOG_LEVEL=INFO
ENV CORS_ALLOWED_ORIGINS=*

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD wget -qO- "http://127.0.0.1:${PORT}/actuator/health" || exit 1

ENTRYPOINT ["java", "-jar", "app.jar"]
