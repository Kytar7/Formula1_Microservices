FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY build/libs/driver-service.jar .
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "driver-service.jar"] 