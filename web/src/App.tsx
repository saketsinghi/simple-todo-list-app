import { useState, useEffect } from 'react';
import { Provider, defaultTheme, View, Heading, Flex } from '@adobe/react-spectrum';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'COMPLETED';
}

// GraphQL Client using fetch with proper structure
class GraphQLClient {
  private endpoint: string;

  constructor(endpoint: string) {
    this.endpoint = endpoint;
  }

  async query(query: string, variables?: any) {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables })
    });
    return response.json();
  }

  async mutate(mutation: string, variables?: any) {
    return this.query(mutation, variables);
  }
}

const client = new GraphQLClient('http://localhost:5001/graphql');

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const data = await client.query(`
        query {
          allTasks {
            id
            title
            description
            status
          }
        }
      `);
      setTasks(data.data.allTasks || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const createTask = async (title: string, description?: string) => {
    setLoading(true);
    try {
      const data = await client.mutate(`
        mutation($title: String!, $description: String) {
          createTask(title: $title, description: $description) {
            id
            title
            description
            status
          }
        }
      `, { title, description });
      
      if (data.data.createTask) {
        setTasks(prev => [...prev, data.data.createTask]);
      }
    } catch (error) {
      console.error('Error creating task:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (taskId: string, status: string) => {
    try {
      const data = await client.mutate(`
        mutation($id: UUID!, $status: TaskStatus!) {
          updateTaskStatus(id: $id, status: $status) {
            id
            title
            description
            status
          }
        }
      `, { id: taskId, status });
      
      if (data.data.updateTaskStatus) {
        setTasks(prev => prev.map(task => 
          task.id === taskId ? { ...task, status: status as 'PENDING' | 'COMPLETED' } : task
        ));
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <Provider theme={defaultTheme}>
      <View padding="size-400" maxWidth="800px" margin="0 auto">
        <Flex direction="column" gap="size-400">
          <Heading level={1} alignSelf="center">
            Simple TO-DO List (GraphQL Client)
          </Heading>
          
          <TaskForm onTaskCreate={createTask} loading={loading} />
          <TaskList tasks={tasks} onTaskUpdate={updateTaskStatus} />
        </Flex>
      </View>
    </Provider>
  );
}

export default App;