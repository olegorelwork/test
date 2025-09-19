# NestJS Deferred Task Example (RunLater + RabbitMQ)

This project demonstrates how to use a `runLater` helper to defer tasks across NestJS services using RabbitMQ.

---

## Prerequisites

- Docker & Docker Compose installed
- Node.js (optional, if running outside Docker)
- In this config I set up 2 servers, one is the actual machine that receive request and another is worker that listen to rabbitmq queue and call functions

---

## 1. Start Docker Containers

Run both the API and Worker containers along with RabbitMQ:

```bash
docker-compose up --build
```
---

## 2. Environment Variables

The Docker Compose file uses the following environment variables:

```yaml
RABBITMQ_URI: amqp://guest:guest@rabbitmq:5672
ENABLE_CONSUMER: "true"  # worker only
```

## 3. Test Deferred Task

You can schedule a deferred task by sending a POST requests to the API:

```bash
curl -X POST "http://localhost:3000/user/1" \
  -H "Content-Type: application/json" \
  -d '{"name": "test"}'

curl -X POST "http://localhost:3000/post"   -H "Content-Type: application/json"   -d '{"title": "test", "message": "my test message"}'
```

After sending post requests you will see logs in worker app:
```
Executing deferred task: {"provider":"UserRepository","method":"update","args":["1",{"name":"test"}],"_retry":0}
Updating user 1 with {"name":"test"}
Executing deferred task: {"provider":"PostsRepository","method":"create","args":[{"title":"test","message":"my test message"}],"_retry":0}
Creating post with {"title":"test","message":"my test message"}
```

## 4. Example Workflow

1. Send a POST request via curl.  
2. The API pushes a deferred task to the RabbitMQ exchange `deferred-exchange` with routing key `deferred.run`.  
3. The worker container subscribes to `deferred.run.queue`.  
4. The worker resolves the provider dynamically and calls the specified method with the provided arguments.  

