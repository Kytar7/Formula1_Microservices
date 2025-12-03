# Formula 1 Microservices Application

A microservice-based application for managing Formula 1 statistics including drivers, teams, races, and results.

## Architecture

The application consists of the following microservices:

1. **Eureka Server** - Service discovery server
2. **Driver Service** - Manages driver information
3. **Team Service** - Manages team information and retrieves driver information via Feign
4. **Race Service** - Manages race and result information
5. **API Gateway** - Single entry point for all services

## Technology Stack

- Spring Boot
- Spring Cloud (Eureka, Feign, Gateway)
- PostgreSQL
- Docker & Docker Compose

## Getting Started

### Prerequisites

- Docker and Docker Compose
- JDK 17 or higher (for development)
- Gradle (for development)

### Running the Application

1. Clone the repository
2. Build all services with Gradle:

```bash
./gradlew clean build
```

3. Start the application using Docker Compose:

```bash
docker-compose down
docker-compose up -d --build
```

4. The services will be available at:
   - Eureka Server: http://localhost:8761
   - API Gateway: http://localhost:8080
   - Driver Service: http://localhost:8081
   - Team Service: http://localhost:8082
   - Race Service: http://localhost:8083

## API Endpoints

### Driver Service
- `GET /drivers` - List all drivers
- `GET /drivers/{id}` - Get driver by ID
- `POST /drivers` - Create a new driver

### Team Service
- `GET /teams` - List all teams
- `GET /teams/{id}` - Get team by ID (includes driver information)
- `POST /teams` - Create a new team

### Race Service
- `GET /races` - List all races
- `GET /races/{id}` - Get race by ID (includes results)
- `GET /races/winner` - Get the latest race with winner information
- `POST /races` - Create a new race
- `POST /races/{raceId}/results` - Add a result to a race

## Accessing the Services

All services can be accessed through the API Gateway at http://localhost:8080. 

docker-compose ps 

docker-compose logs api-gateway
docker-compose logs driver-service 

./gradlew eureka-server:bootRun 

./gradlew driver-service:bootRun 