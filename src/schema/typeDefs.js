const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
  }

  enum TaskStatus {
    TODO
    IN_PROGRESS
    DONE
  }


  type Task {
    id: ID!
    title: String!
    status: TaskStatus!
    createdBy: User!
  }

  type Query {
    tasks: [Task!]!
  }

  type Mutation {
    createTask(title: String!): Task!
    updateTaskStatus(id: ID!, status: TaskStatus!): Task!
    deleteTask(id: ID!): Boolean!
  }
`;

export default typeDefs;
