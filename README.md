# Simple TO-DO List with Real-Time Sync

A production-ready TO-DO application built with ASP.NET Core 8, HotChocolate GraphQL, React with Adobe Spectrum UI, and Relay for real-time synchronization.

## Tech Stack

- **Backend:** ASP.NET Core 8, HotChocolate GraphQL, Entity Framework Core, SQL Server
- **Frontend:** React (Vite + TypeScript), Adobe React Spectrum UI, Relay GraphQL client
- **Real-time:** GraphQL subscriptions over WebSockets
- **Database:** SQL Server (Docker container)
- **Containerization:** Docker Compose with api, web, and db services

## Features

- Create and manage tasks with title and description
- Toggle task status between PENDING and COMPLETED
- Real-time updates across all connected clients via GraphQL subscriptions
- Clean, accessible UI using Adobe React Spectrum components
- Fully containerized development and production environment

## Prerequisites

- Docker and Docker Compose
- (Optional for development) Node.js 20+, pnpm, .NET 8 SDK

## Quick Start

1. **Clone and setup environment:**
   ```bash
   cp .env.example .env
   ```

2. **Start all services:**
   ```bash
   docker compose up --build
   ```

3. **Access the application:**
   - Web UI: http://localhost/
   - GraphQL Playground: http://localhost:5000/graphql
   - API Documentation: http://localhost:5000/swagger

## Development Setup (Optional)

### Backend Development
```bash
cd api
dotnet restore && dotnet tool restore
dotnet ef database update
dotnet watch
```

### Frontend Development
```bash
cd web
pnpm install
pnpm relay
pnpm dev
```

## Architecture Decisions

### Backend
- **HotChocolate GraphQL**: Chosen for its excellent .NET integration and built-in subscription support
- **Entity Framework Core**: Provides robust ORM capabilities with SQL Server
- **In-Memory Pub/Sub**: Sufficient for single-instance real-time updates
- **Multi-stage Docker builds**: Optimizes container size and build performance

### Frontend
- **Relay Modern**: Provides efficient GraphQL client with automatic caching and real-time updates
- **Adobe React Spectrum**: Ensures accessible, consistent UI components
- **Vite**: Fast development server and optimized production builds
- **TypeScript**: Type safety across the entire frontend codebase

### Real-time Strategy
- GraphQL subscriptions over WebSockets for instant task updates
- Relay automatically updates the UI when subscription events are received
- Optimistic updates for immediate user feedback

## AI Development Process

This project was generated using **Amazon Q Developer** with the following approach:

### Most Effective Prompts
1. **Comprehensive specification**: Providing detailed tech stack requirements and exact file structure
2. **Production-ready focus**: Emphasizing Docker containerization and real-world deployment scenarios
3. **Real-time requirements**: Clearly specifying GraphQL subscription implementation needs

### AI Tools Used
- **Amazon Q Developer**: Primary code generation and architecture planning
- **Model capabilities**: Leveraged for full-stack development across .NET, React, GraphQL, and Docker

### Generated Components
- Complete ASP.NET Core GraphQL API with HotChocolate
- React frontend with Relay integration and Adobe Spectrum UI
- Docker containerization with multi-service orchestration
- Entity Framework migrations and database setup
- Real-time subscription implementation

## Limitations & Considerations

### Current Implementation
- **Single-instance scaling**: In-memory pub/sub doesn't scale across multiple API instances
- **Basic error handling**: Production deployment would need comprehensive error boundaries
- **Security**: No authentication/authorization implemented
- **Database**: No connection pooling or advanced SQL Server optimizations

### Production Enhancements
- Replace in-memory pub/sub with Redis for horizontal scaling
- Add authentication (JWT/OAuth)
- Implement comprehensive logging and monitoring
- Add database connection resilience and retry policies
- Set up CI/CD pipelines
- Add comprehensive test coverage

## Troubleshooting

### Common Issues

**Port conflicts:**
```bash
# Check if ports are in use
lsof -i :5000,80,1433
```

**Database connection issues:**
- Ensure SQL Server container is healthy: `docker compose ps`
- Check logs: `docker compose logs db`
- Verify environment variables in `.env`

**Frontend build issues:**
- Clear node_modules: `rm -rf web/node_modules && cd web && pnpm install`
- Regenerate Relay artifacts: `cd web && pnpm relay`

**API startup issues:**
- Check EF migrations: `docker compose logs api`
- Verify database connection string in appsettings.json

## Project Structure

```
├── README.md
├── .editorconfig
├── .gitignore
├── .env.example
├── docker-compose.yml
├── api/
│   ├── src/Todo.Api/
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   ├── GraphQL/
│   │   ├── Data/
│   │   ├── Models/
│   │   └── Dockerfile
│   └── Todo.sln
└── web/
    ├── src/
    │   ├── components/
    │   ├── graphql/
    │   └── styles/
    ├── package.json
    ├── relay.config.js
    └── Dockerfile
```

## Reflections

The development process showcased Amazon Q's ability to:
- Generate cohesive full-stack applications with complex real-time requirements
- Handle multiple technology integrations (GraphQL, Relay, Docker, EF Core)
- Produce production-ready code with proper containerization
- Maintain consistency across different programming languages and frameworks

The AI-generated codebase provides a solid foundation that can be extended with additional features like authentication, advanced caching, and horizontal scaling capabilities.