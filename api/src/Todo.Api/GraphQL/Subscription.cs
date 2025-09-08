using HotChocolate.Subscriptions;
using Todo.Api.Models;

namespace Todo.Api.GraphQL;

public class Subscription
{
    [Subscribe]
    public TaskItem TaskCreated([EventMessage] TaskItem task) => task;

    [Subscribe]
    public TaskItem TaskUpdated([EventMessage] TaskItem task) => task;
}