using HotChocolate.Subscriptions;
using Todo.Api.Models;

namespace Todo.Api.Subscriptions;

public class TaskEventSender
{
    private readonly ITopicEventSender _eventSender;

    public TaskEventSender(ITopicEventSender eventSender)
    {
        _eventSender = eventSender;
    }

    public virtual async Task SendTaskCreatedAsync(TaskItem task)
    {
        await _eventSender.SendAsync("taskCreated", task);
    }

    public virtual async Task SendTaskUpdatedAsync(TaskItem task)
    {
        await _eventSender.SendAsync("taskUpdated", task);
    }
}