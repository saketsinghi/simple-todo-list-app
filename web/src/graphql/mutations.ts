import { graphql } from 'relay-runtime';

export const CREATE_TASK_MUTATION = graphql`
  mutation mutationsCreateTaskMutation($title: String!, $description: String) {
    createTask(title: $title, description: $description) {
      id
      title
      description
      status
    }
  }
`;

export const UPDATE_TASK_STATUS_MUTATION = graphql`
  mutation mutationsUpdateTaskStatusMutation($id: ID!, $status: TaskStatus!) {
    updateTaskStatus(id: $id, status: $status) {
      id
      title
      description
      status
    }
  }
`;