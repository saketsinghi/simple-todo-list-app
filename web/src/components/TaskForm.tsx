import React, { useState } from 'react';
import { Button, TextField, TextArea, Flex, View } from '@adobe/react-spectrum';

interface TaskFormProps {
  onTaskCreate: (title: string, description?: string) => void;
  loading: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onTaskCreate, loading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) return;
    onTaskCreate(title.trim(), description.trim() || undefined);
    setTitle('');
    setDescription('');
  };

  return (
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
          onPress={handleSubmit}
          isDisabled={!title.trim() || loading}
        >
          {loading ? 'Adding...' : 'Add Task'}
        </Button>
      </Flex>
    </View>
  );
};