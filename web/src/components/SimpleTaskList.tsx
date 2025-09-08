import React, { useState, useEffect } from 'react';
import { Button, TextField, TextArea, Flex, View, Heading, Divider, Checkbox, Text } from '@adobe/react-spectrum';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'COMPLETED';
}

export const SimpleTaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5001/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            query {
              allTasks {
                id
                title
                description
                status
              }
            }
          `
        })
      });
      const data = await response.json();
      setTasks(data.data.allTasks || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const createTask = async () => {
    if (!title.trim()) return;
    
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5001/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            mutation($title: String!, $description: String) {
              createTask(title: $title, description: $description) {
                id
                title
                description
                status
              }
            }
          `,
          variables: { title: title.trim(), description: description.trim() || null }
        })
      });
      const data = await response.json();
      if (data.data.createTask) {
        setTasks(prev => [...prev, data.data.createTask]);
        setTitle('');
        setDescription('');
      }
    } catch (error) {
      console.error('Error creating task:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskStatus = async (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    console.log('Toggling task:', taskId, 'from', currentStatus, 'to', newStatus);
    
    try {
      const response = await fetch('http://localhost:5001/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            mutation($id: UUID!, $status: TaskStatus!) {
              updateTaskStatus(id: $id, status: $status) {
                id
                title
                description
                status
              }
            }
          `,
          variables: { id: taskId, status: newStatus }
        })
      });
      const data = await response.json();
      console.log('Update response:', data);
      if (data.data?.updateTaskStatus) {
        setTasks(prev => prev.map(task => 
          task.id === taskId ? { ...task, status: newStatus as 'PENDING' | 'COMPLETED' } : task
        ));
      } else if (data.errors) {
        console.error('GraphQL errors:', data.errors);
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const pendingTasks = tasks.filter(task => task.status === 'PENDING');
  const completedTasks = tasks.filter(task => task.status === 'COMPLETED');

  return (
    <View padding="size-400" maxWidth="800px" margin="0 auto">
      <Flex direction="column" gap="size-400">
        <Heading level={1} alignSelf="center">
          Simple TO-DO List
        </Heading>
        
        {/* Task Form */}
        <View padding="size-200" backgroundColor="gray-100" borderRadius="medium">
          <Flex direction="column" gap="size-150">
            <TextField
              label="Task Title"
              value={title}
              onChange={setTitle}
              isRequired
              placeholder="Enter task title..."
            />
            <TextArea
              label="Description"
              value={description}
              onChange={setDescription}
              placeholder="Enter task description (optional)..."
            />
            <Button
              variant="cta"
              onPress={createTask}
              isDisabled={!title.trim() || loading}
            >
              {loading ? 'Adding...' : 'Add Task'}
            </Button>
          </Flex>
        </View>

        {/* Task Lists */}
        <View padding="size-200">
          <Flex direction="column" gap="size-300">
            {/* Pending Tasks */}
            <View>
              <Heading level={3}>Pending Tasks ({pendingTasks.length})</Heading>
              <Divider />
              {pendingTasks.length === 0 ? (
                <Text>No pending tasks</Text>
              ) : (
                <Flex direction="column" gap="size-150" marginTop="size-150">
                  {pendingTasks.map(task => (
                    <View key={task.id} padding="size-150" backgroundColor="gray-50" borderRadius="medium">
                      <Flex alignItems="start" gap="size-150">
                        <Checkbox
                          isSelected={false}
                          onChange={() => toggleTaskStatus(task.id, task.status)}
                        />
                        <Flex direction="column" flex={1}>
                          <Text>{task.title}</Text>
                          {task.description && (
                            <Text marginTop="size-75">
                              {task.description}
                            </Text>
                          )}
                        </Flex>
                      </Flex>
                    </View>
                  ))}
                </Flex>
              )}
            </View>

            {/* Completed Tasks */}
            <View>
              <Heading level={3}>Completed Tasks ({completedTasks.length})</Heading>
              <Divider />
              {completedTasks.length === 0 ? (
                <Text>No completed tasks</Text>
              ) : (
                <Flex direction="column" gap="size-150" marginTop="size-150">
                  {completedTasks.map(task => (
                    <View key={task.id} padding="size-150" backgroundColor="green-400" borderRadius="medium">
                      <Flex alignItems="start" gap="size-150">
                        <Checkbox
                          isSelected={true}
                          onChange={() => toggleTaskStatus(task.id, task.status)}
                        />
                        <Flex direction="column" flex={1}>
                          <Text>
                            <s>{task.title}</s>
                          </Text>
                          {task.description && (
                            <Text marginTop="size-75">
                              <s>{task.description}</s>
                            </Text>
                          )}
                        </Flex>
                      </Flex>
                    </View>
                  ))}
                </Flex>
              )}
            </View>
          </Flex>
        </View>
      </Flex>
    </View>
  );
};