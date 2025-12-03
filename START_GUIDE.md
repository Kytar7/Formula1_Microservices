# 🏎️ Formula1 Microservices - Полная инструкция по запуску

## 📋 Структура проекта

Проект состоит из 5 микросервисов:

1. **eureka-server** (порт 8761) - Service Discovery
2. **driver-service** (порт 8081) - Управление водителями
3. **team-service** (порт 8082) - Управление командами
4. **race-service** (порт 8083) - Управление гонками
5. **api-gateway** (порт 8080) - API Gateway (маршрутизация запросов)

**База данных:** PostgreSQL (порт 5432)

---

## 🚀 Вариант 1: Запуск через Docker Compose (РЕКОМЕНДУЕТСЯ)

### Шаг 1: Подготовка

1. **Убедись, что Docker Desktop запущен**
2. **Убедись, что порты свободны:**
   - 5432 (PostgreSQL)
   - 8761 (Eureka)
   - 8080 (API Gateway)
   - 8081 (Driver Service)
   - 8082 (Team Service)
   - 8083 (Race Service)

### Шаг 2: Сборка и запуск

```powershell
# Перейди в корневую директорию проекта
cd C:\Users\arman\IdeaProjects\Micro_ja

# Останови и удали старые контейнеры (если есть)
docker-compose down -v

# Собери и запусти все сервисы
docker-compose up --build -d
```

### Шаг 3: Проверка запуска

```powershell
# Проверь статус всех контейнеров
docker-compose ps

# Проверь логи PostgreSQL (должна создаться база formula1)
docker logs postgres

# Проверь логи Eureka
docker logs eureka-server

# Проверь логи сервисов
docker logs driver-service
docker logs team-service
docker logs race-service
docker logs api-gateway
```

### Шаг 4: Проверка работы

1. **Eureka Dashboard:** http://localhost:8761
   - Должны быть зарегистрированы: driver-service, team-service, race-service, api-gateway

2. **API Gateway:** http://localhost:8080
   - Health: http://localhost:8080/actuator/health

3. **Проверка сервисов:**
   - Driver Service: http://localhost:8081/actuator/health
   - Team Service: http://localhost:8082/actuator/health
   - Race Service: http://localhost:8083/actuator/health

4. **Проверка API через Gateway:**
   - Drivers: http://localhost:8080/drivers
   - Teams: http://localhost:8080/teams
   - Races: http://localhost:8080/races

---

## 🔧 Вариант 2: Локальный запуск (для разработки)

### Шаг 1: Запусти PostgreSQL через Docker

```powershell
docker-compose up -d postgres
```

Подожди 10-15 секунд, пока PostgreSQL инициализируется.

### Шаг 2: Проверь базу данных

```powershell
# Проверь, что база создана
docker exec -e PGPASSWORD=formula1 postgres psql -U formula1 -l
```

### Шаг 3: Запусти сервисы из IntelliJ IDEA

**Порядок запуска:**

1. **Eureka Server** (первым!)
   - Run Configuration: `EurekaServerApplication`
   - Program arguments: (пусто)
   - Environment variables: (пусто)
   - Проверь: http://localhost:8761

2. **Driver Service**
   - Run Configuration: `DriverServiceApplication`
   - Program arguments:
     ```
     --spring.datasource.url=jdbc:postgresql://localhost:5432/formula1
     --spring.datasource.username=formula1
     --spring.datasource.password=formula1
     --eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
     ```
   - Проверь: http://localhost:8081/actuator/health

3. **Team Service**
   - Run Configuration: `TeamServiceApplication`
   - Program arguments:
     ```
     --spring.datasource.url=jdbc:postgresql://localhost:5432/formula1
     --spring.datasource.username=formula1
     --spring.datasource.password=formula1
     --eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
     ```
   - Проверь: http://localhost:8082/actuator/health

4. **Race Service**
   - Run Configuration: `RaceServiceApplication`
   - Program arguments:
     ```
     --spring.datasource.url=jdbc:postgresql://localhost:5432/formula1
     --spring.datasource.username=formula1
     --spring.datasource.password=formula1
     --eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
     ```
   - Проверь: http://localhost:8083/actuator/health

5. **API Gateway** (последним!)
   - Run Configuration: `ApiGatewayApplication`
   - Program arguments:
     ```
     --eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
     ```
   - Проверь: http://localhost:8080/actuator/health

---

## 🐛 Решение проблем

### Проблема: База данных не создается

**Решение:**
```powershell
# Удали старый volume и пересоздай
docker-compose down -v
docker-compose up -d postgres

# Подожди 10 секунд, затем проверь
docker exec -e PGPASSWORD=formula1 postgres psql -U formula1 -l
```

### Проблема: Ошибка аутентификации PostgreSQL

**Решение:**
- Убедись, что используешь правильные креды:
  - Username: `formula1`
  - Password: `formula1`
  - Database: `formula1`
  - Host: `localhost` (для локального запуска) или `postgres` (для Docker)

### Проблема: Сервисы не регистрируются в Eureka

**Решение:**
1. Убедись, что Eureka запущен первым
2. Проверь URL в application.properties: `http://localhost:8761/eureka/` (для локального) или `http://eureka-server:8761/eureka/` (для Docker)
3. Подожди 30-60 секунд (регистрация происходит не мгновенно)

### Проблема: API Gateway не находит сервисы

**Решение:**
1. Проверь, что все сервисы зарегистрированы в Eureka: http://localhost:8761
2. Убедись, что в Gateway настроены правильные маршруты
3. Проверь логи Gateway: `docker logs api-gateway`

---

## 📊 Архитектура

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ API Gateway │ (порт 8080)
│  (Spring    │
│   Cloud     │
│  Gateway)   │
└──────┬──────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ▼              ▼              ▼              ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│  Driver  │  │   Team   │  │   Race   │  │  Eureka  │
│ Service  │  │ Service  │  │ Service  │  │  Server  │
│  :8081   │  │  :8082   │  │  :8083   │  │  :8761   │
└────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘
     │            │              │             │
     └────────────┴──────────────┴─────────────┘
                    │
                    ▼
            ┌──────────────┐
            │  PostgreSQL  │
            │   :5432      │
            │  formula1 DB │
            └──────────────┘
```

---

## 🔍 Полезные команды

```powershell
# Просмотр логов всех сервисов
docker-compose logs -f

# Просмотр логов конкретного сервиса
docker logs driver-service -f

# Перезапуск конкретного сервиса
docker-compose restart driver-service

# Остановка всех сервисов
docker-compose down

# Остановка с удалением volumes (удалит БД!)
docker-compose down -v

# Проверка подключения к PostgreSQL
docker exec -e PGPASSWORD=formula1 postgres psql -U formula1 -d formula1 -c "SELECT COUNT(*) FROM driver;"
```

---

## ✅ Чеклист запуска

- [ ] Docker Desktop запущен
- [ ] Порты 5432, 8761, 8080-8083 свободны
- [ ] Выполнена команда `docker-compose up --build -d`
- [ ] Все контейнеры в статусе "healthy" или "running"
- [ ] Eureka доступен: http://localhost:8761
- [ ] Все сервисы зарегистрированы в Eureka
- [ ] API Gateway доступен: http://localhost:8080/actuator/health
- [ ] Тестовые запросы через Gateway работают

---

**Готово!** Теперь твой проект должен полностью работать! 🎉

