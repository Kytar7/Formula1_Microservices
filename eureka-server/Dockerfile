FROM eclipse-temurin:17-jdk-alpine

# Install wget for healthcheck
RUN apk add --no-cache wget

WORKDIR /app
COPY build/libs/eureka-server.jar .
EXPOSE 8761
ENTRYPOINT ["java", "-jar", "eureka-server.jar"] 