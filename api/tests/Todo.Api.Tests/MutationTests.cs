using Microsoft.EntityFrameworkCore;
using Todo.Api.Data;
using Todo.Api.GraphQL;
using Todo.Api.Models;
using Todo.Api.Subscriptions;
using Xunit;

namespace Todo.Api.Tests;

public class MutationTests
{
    private TasksDbContext GetInMemoryContext()
    {
        var options = new DbContextOptionsBuilder<TasksDbContext>()
            .UseInMemoryDatabase(databaseName: Guid.NewGuid().ToString())
            .Options;
        return new TasksDbContext(options);
    }

    [Fact]
    public async Task CreateTask_ShouldCreateTaskWithCorrectProperties()
    {
        // Arrange
        using var context = GetInMemoryContext();
        var eventSender = new MockTaskEventSender();
        var mutation = new Mutation();

        // Act
        var result = await mutation.CreateTask("Test Task", "Test Description", context, eventSender);

        // Assert
        Assert.NotNull(result);
        Assert.Equal("Test Task", result.Title);
        Assert.Equal("Test Description", result.Description);
        Assert.Equal(Models.TaskStatus.PENDING, result.Status);
        Assert.NotEqual(Guid.Empty, result.Id);

        var taskInDb = await context.Tasks.FirstOrDefaultAsync(t => t.Id == result.Id);
        Assert.NotNull(taskInDb);
        Assert.Equal("Test Task", taskInDb.Title);
    }

    [Fact]
    public async Task UpdateTaskStatus_ShouldUpdateExistingTask()
    {
        // Arrange
        using var context = GetInMemoryContext();
        var eventSender = new MockTaskEventSender();
        var mutation = new Mutation();

        var task = new TaskItem { Title = "Test Task", Status = Models.TaskStatus.PENDING };
        context.Tasks.Add(task);
        await context.SaveChangesAsync();

        // Act
        var result = await mutation.UpdateTaskStatus(task.Id, Models.TaskStatus.COMPLETED, context, eventSender);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(Models.TaskStatus.COMPLETED, result.Status);
        
        var taskInDb = await context.Tasks.FirstOrDefaultAsync(t => t.Id == task.Id);
        Assert.NotNull(taskInDb);
        Assert.Equal(Models.TaskStatus.COMPLETED, taskInDb.Status);
    }
}

public class MockTaskEventSender : TaskEventSender
{
    public MockTaskEventSender() : base(null!) { }

    public override async Task SendTaskCreatedAsync(TaskItem task)
    {
        await Task.CompletedTask;
    }

    public override async Task SendTaskUpdatedAsync(TaskItem task)
    {
        await Task.CompletedTask;
    }
}