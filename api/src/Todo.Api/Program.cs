using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.GraphQL;
using Todo.Api.Infrastructure;
using Todo.Api.Subscriptions;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddDbContext<TasksDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddScoped<TaskEventSender>();

builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>()
    .AddSubscriptionType<Subscription>()
    .AddType<TaskType>()
    .AddInMemorySubscriptions();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();
app.UseWebSockets();
app.MapGraphQL();

app.MapGet("/health", () => "Healthy");

// Initialize database
await app.Services.EnsureDatabaseCreatedAsync();

app.Run();