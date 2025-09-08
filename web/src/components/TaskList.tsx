import React from 'react';
import { Checkbox, Text, View, Flex, Heading, Divider } from '@adobe/react-spectrum';

interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'COMPLETED';
}

interface TaskListProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, status: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onTaskUpdate }) => {
  const handleStatusToggle = (taskId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'PENDING' ? 'COMPLETED' : 'PENDING';
    onTaskUpdate(taskId, newStatus);
  };

  const pendingTasks = tasks.filter(task => task.status === 'PENDING');
  const completedTasks = tasks.filter(task => task.status === 'COMPLETED');

  return (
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
              {pendingTasks.map((task: any) => (
                <View key={task.id} padding="size-150" backgroundColor="gray-50" borderRadius="medium">
                  <Flex alignItems="start" gap="size-150">
                    <Checkbox
                      isSelected={false}
                      onChange={() => handleStatusToggle(task.id, task.status)}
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
              {completedTasks.map((task: any) => (
                <View key={task.id} padding="size-150" backgroundColor="green-400" borderRadius="medium">
                  <Flex alignItems="start" gap="size-150">
                    <Checkbox
                      isSelected={true}
                      onChange={() => handleStatusToggle(task.id, task.status)}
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
  );
};