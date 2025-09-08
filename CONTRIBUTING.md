# Contributing to Simple TO-DO List

## Development Setup

### Prerequisites
- Docker and Docker Compose
- .NET 8 SDK (for local development)
- Node.js 20+ and pnpm (for local development)

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd simpleToDoList

# Copy environment file
cp .env.example .env

# Start all services
docker compose up --build
```

### Local Development

#### Backend Development
```bash
cd api
dotnet restore
dotnet ef database update
dotnet watch
```

#### Frontend Development
```bash
cd web
pnpm install
pnpm relay
pnpm dev
```

## Code Quality

- Follow existing code style and patterns
- Ensure all tests pass before submitting PR
- Add tests for new functionality
- Update documentation as needed

## Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure tests pass
5. Submit a pull request with clear description

## Architecture Guidelines

- Keep GraphQL schema simple and focused
- Use proper error handling
- Follow React best practices
- Maintain Docker container efficiency