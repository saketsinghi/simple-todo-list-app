# Deployment Guide

## Local Development

### Prerequisites
- Docker Desktop
- Git

### Quick Start
```bash
git clone <your-repo-url>
cd simpleToDoList
cp .env.example .env
docker compose up --build
```

Access the application at:
- Web UI: http://localhost/
- GraphQL Playground: http://localhost:5001/graphql

## Production Deployment

### Docker Compose (Recommended)
```bash
# Production environment
cp .env.example .env.production
# Edit .env.production with production values

docker compose -f docker-compose.yml up -d
```

### Environment Variables
Required environment variables in `.env`:
```
ASPNETCORE_ENVIRONMENT=Production
ConnectionStrings__DefaultConnection=Server=db;Database=TodoDb;User=sa;Password=YourStrong@Passw0rd;TrustServerCertificate=true;
CORS_ORIGINS=http://localhost,https://yourdomain.com
```

### Health Checks
- API Health: http://localhost:5001/health
- Database connectivity is verified on startup

### Scaling Considerations
- For multiple API instances, replace in-memory pub/sub with Redis
- Use external SQL Server for production workloads
- Configure load balancer for frontend containers

### Security Notes
- Change default SQL Server password
- Configure HTTPS certificates
- Set up proper CORS origins
- Enable authentication if required