const typeDefs = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type AuthPayload {
    token: String!
    user: User!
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
    #Auth
    register(name: String!, email: String!, password: String!): AuthPayload!
    login(email: String!, password: String!): AuthPayload!

    #Task
    createTask(title: String!): Task!
    updateTaskStatus(id: ID!, status: TaskStatus!): Task!
    deleteTask(id: ID!): Boolean!
  }
`;

export default typeDefs;
