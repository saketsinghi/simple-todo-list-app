using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.Models;

namespace Todo.Api.GraphQL;

public class Query
{
    public async Task<List<TaskItem>> GetAllTasks([Service] TasksDbContext context)
    {
        return await context.Tasks.ToListAsync();
    }
}