FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY build/libs/race-service.jar .
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "race-service.jar"] 