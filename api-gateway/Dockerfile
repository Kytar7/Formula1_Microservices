FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY build/libs/api-gateway.jar .
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "api-gateway.jar"] 