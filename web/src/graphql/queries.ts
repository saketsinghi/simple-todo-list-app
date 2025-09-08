import { graphql } from 'relay-runtime';

export const GET_ALL_TASKS_QUERY = graphql`
  query queriesGetAllTasksQuery {
    getAllTasks {
      id
      title
      description
      status
    }
  }
`;