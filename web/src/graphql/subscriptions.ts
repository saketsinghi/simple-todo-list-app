import { graphql } from 'relay-runtime';

export const TASK_CREATED_SUBSCRIPTION = graphql`
  subscription subscriptionsTaskCreatedSubscription {
    taskCreated {
      id
      title
      description
      status
    }
  }
`;

export const TASK_UPDATED_SUBSCRIPTION = graphql`
  subscription subscriptionsTaskUpdatedSubscription {
    taskUpdated {
      id
      title
      description
      status
    }
  }
`;