NestJS Microservices Architecture

<p align="center"> <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a> </p>

🚀 Overview
This repository contains a high-performance backend system built with NestJS, following a Microservices Architecture. The system is designed for high availability and scalability, utilizing independent databases for each service and a centralized API Gateway for orchestration.

🏗 System Architecture
The project is split into specialized services that communicate asynchronously and synchronously:

API Gateway: The single entry point for all client requests. Handles rate limiting, request routing, and unified response formatting.

Auth Service: Manages user identity, JWT issuance, RBAC (Role-Based Access Control), and session security.

Order Service: Handles the business logic for order creation, state management, and lifecycle tracking.

Payment Service: Manages transaction processing, integration with external gateways, and payment status verification.

🗄 Database Strategy
In alignment with microservice best practices, each service maintains its own unique database instance (PostgreSQL/MongoDB). This ensures:

Loose Coupling: No shared database schema between services.

Independent Scaling: Scale the Order database separately from the Auth database.

Fault Tolerance: A failure in the Payment database does not crash the Auth service.

🛠 Tech Stack
Framework: NestJS (TypeScript)

Communication: Redis Pub/Sub / RabbitMQ (Message Brokers) & gRPC/HTTP

ORM/Database: Prisma / TypeORM with PostgreSQL

Security: Passport.js, JWT, OAuth2

Validation: Class-validator & Pipes

🚦 Getting Started

1. Installation
   Clone the repository and install dependencies for all services:

Bash

$ npm install 2. Environment Setup
Create a .env file in each service directory (or root if using a Monorepo) and configure your database strings and microservice ports:

Code snippet

# Example .env

DATABASE_URL="postgresql://user:password@localhost:5432/service_db"
AUTH_SERVICE_PORT=3001
PAYMENT_SERVICE_PORT=3002
ORDER_SERVICE_PORT=3003 3. Running the System
Bash

# Start all services in development mode

$ npm run start:dev

# Start specific service (if using Monorepo/Nx)

$ nest start auth-service
🧪 Testing
Each service includes a comprehensive suite of unit and integration tests to ensure reliable communication.

Bash

# unit tests

$ npm run test

# e2e tests

$ npm run test:e2e

# test coverage

$ npm run test:cov
📡 Interconnection Flow
Client sends a request to the API Gateway.

API Gateway communicates with Auth Service to validate the token.

Upon validation, request is routed to Order Service.

Order Service triggers the Payment Service via an Event-Driven message to process the transaction.

Payment Service emits a payment.success event to update the Order Service
