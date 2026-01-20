
import { ApolloServer } from '@apollo/server';
import { getContext } from './context/auth.js';
import { startStandaloneServer } from '@apollo/server/standalone';
import typeDefs from './schema/typeDefs.js';
import resolvers from './resolvers/index.js';


// const getContext = async ({ req }) => {
//   const user = { id: "1", name: "Mahesh" }; // mock authenticated user
//   return { user };
// };

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

const { url } = await startStandaloneServer(server, {
    // context: getContext,
     context: async ({ req }) => {
    return { user: { id: "1", name: "John Doe" } }; // mock logged-in user
  },
});

console.log(`🚀 Server running at ${url}`);
