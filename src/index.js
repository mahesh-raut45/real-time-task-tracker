
import { ApolloServer } from '@apollo/server';
import { getContext } from './context/auth.js';
import { startStandaloneServer } from '@apollo/server/standalone';
import typeDefs from './schema/typeDefs.js';
import resolvers from './resolvers/index.js';

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

const { url } = await startStandaloneServer(server, {
    context: getContext,
});

console.log(`🚀 Server running at ${url}`);
