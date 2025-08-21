# Serverless Compose Demo Application

This demo application showcases Serverless Framework Compose with the following features:

## Architecture

- **4 Services**: user-service, notification-service, analytics-service, health-check-service
- **Shared Dependencies**: Common npm modules in `/common` directory
- **Service Location**: All services are in `src/services/` (not root)
- **Compose Configuration**: `serverless-compose.yml` is in the root
- **Single Command Deployment**: Deploy all services from root with `serverless deploy`
- **Parallel Deployment**: Independent services deploy in parallel for faster builds

## Directory Structure

```
├── serverless-compose.yml          # Compose configuration in root
├── common/                         # Shared npm modules
│   ├── package.json
│   └── index.js                   # Common utilities (formatResponse, logger, etc.)
└── src/services/                  # Services directory (not in root)
    ├── user-service/              # User management service
    │   ├── serverless.yml
    │   ├── package.json
    │   └── src/handlers/
    ├── notification-service/       # Notification service
    │   ├── serverless.yml
    │   ├── package.json
    │   └── src/handlers/
    └── analytics-service/         # Analytics tracking service
        ├── serverless.yml
        ├── package.json
        └── src/handlers/
```

## Services

### 1. User Service
- **Functions**: createUser, getUser, listUsers
- **Resources**: DynamoDB table for users
- **Dependencies**: None (deploys in parallel with health-check-service)
- **Endpoints**: 
  - `POST /users` - Create user
  - `GET /users/{id}` - Get user
  - `GET /users` - List users

### 2. Health-Check Service ⭐ **INDEPENDENT**
- **Functions**: healthCheck, systemStatus, generateHealthReport
- **Resources**: DynamoDB table for metrics
- **Dependencies**: **None** - deploys in parallel with user-service!
- **Endpoints**: 
  - `GET /health` - Basic health check
  - `GET /status` - Detailed system status
  - `GET /health/report` - Comprehensive health report

### 3. Notification Service
- **Functions**: sendNotification, sendHttpNotification, sendWelcomeEmail
- **Resources**: SQS queue for notifications
- **Dependencies**: Uses User Service API endpoint
- **Endpoints**: 
  - `POST /notifications/send` - Send notification
  - `POST /notifications/webhook` - Send HTTP webhook

### 4. Analytics Service
- **Functions**: trackEvent, getAnalytics, generateReport (scheduled)
- **Resources**: DynamoDB table for analytics
- **Dependencies**: Uses User Service API and Notification Service queue
- **Endpoints**: 
  - `POST /analytics/track` - Track event
  - `GET /analytics/{userId}` - Get user analytics

## Shared Dependencies

All services use the shared `common-utils` module which provides:

- `formatResponse()` - Standardized API response formatting
- `logger` - Structured logging with timestamps
- `generateId()` - UUID generation
- `validateRequired()` - Input validation
- `moment` - Date/time utilities
- `lodash` - Utility functions

## Service Dependencies & Parallel Deployment

The deployment strategy demonstrates both parallel and sequential deployment:

**Parallel Deployment (Phase 1):**
1. `user-service` and `health-check-service` deploy **in parallel** (no dependencies)

**Sequential Deployment (Phase 2):**
2. `notification-service` (depends on user-service) 
3. `analytics-service` (depends on both user-service and notification-service)

Cross-service outputs are passed via parameters:
- `${user-service.ApiEndpoint}` → notification-service and analytics-service  
- `${notification-service.NotificationQueueUrl}` → analytics-service

⚡ **Parallel deployment benefit**: health-check-service has no dependencies, so it can deploy simultaneously with user-service, reducing overall deployment time!

## Usage

### Deploy All Services
```bash
serverless deploy
```

### Deploy Specific Service
```bash
serverless deploy --service=user-service
# or
serverless user-service deploy
```

### Remove All Services
```bash
serverless remove
```

### Get Info for All Services
```bash
serverless info
```

### Service-Specific Commands
```bash
serverless user-service logs --function=getUser
serverless notification-service invoke --function=sendNotification
```

## Demo Features Highlighted

✅ **Multiple services sharing a single directory for common npm modules**  
✅ **Services located in `src/services/` (not root)**  
✅ **`serverless-compose.yml` in root**  
✅ **Single command deployment from root**  
✅ **Functions bundle and use shared npm modules**  
✅ **Functions demonstrate execution with shared utilities**

## Testing the Setup

Each service includes functions that demonstrate the use of shared modules:

- All functions use `formatResponse()` for consistent API responses
- All functions use the shared `logger` for structured logging
- Functions use `validateRequired()`, `generateId()`, and `moment` utilities
- The shared modules are successfully bundled and deployed with each function