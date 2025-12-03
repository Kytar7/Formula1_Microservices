FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY build/libs/team-service.jar .
EXPOSE 8082
ENTRYPOINT ["java", "-jar", "team-service.jar"] 