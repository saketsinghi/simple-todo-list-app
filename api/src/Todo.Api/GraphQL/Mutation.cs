using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.Models;
using Todo.Api.Subscriptions;

namespace Todo.Api.GraphQL;

public class Mutation
{
    public async Task<TaskItem> CreateTask(
        string title,
        string? description,
        [Service] TasksDbContext context,
        [Service] TaskEventSender eventSender)
    {
        var task = new TaskItem
        {
            Title = title,
            Description = description,
            Status = Models.TaskStatus.PENDING
        };

        context.Tasks.Add(task);
        await context.SaveChangesAsync();

        await eventSender.SendTaskCreatedAsync(task);

        return task;
    }

    public async Task<TaskItem> UpdateTaskStatus(
        Guid id,
        Models.TaskStatus status,
        [Service] TasksDbContext context,
        [Service] TaskEventSender eventSender)
    {
        var task = await context.Tasks.FirstOrDefaultAsync(t => t.Id == id);
        if (task == null)
        {
            throw new GraphQLException("Task not found");
        }

        task.Status = status;
        await context.SaveChangesAsync();

        await eventSender.SendTaskUpdatedAsync(task);

        return task;
    }
}