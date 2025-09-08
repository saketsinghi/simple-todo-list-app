using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;

namespace Todo.Api.Infrastructure;

public static class EfExtensions
{
    public static async Task EnsureDatabaseCreatedAsync(this IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<TasksDbContext>();
        await context.Database.MigrateAsync();
    }
}