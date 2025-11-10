import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './graphql/schema';
import { resolvers } from './graphql/resolvers';
import connectDB from './config/db';

const PORT = parseInt(process.env.PORT || '4000');

async function startServer() {
  // Conectar a MongoDB
  await connectDB();

  // Crear Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Iniciar servidor
  const { url } = await startStandaloneServer(server, {
    listen: { port: PORT },
  });

  console.log(`🚀 Servidor GraphQL listo en ${url}`);
  console.log(`📊 GraphQL Playground disponible en ${url}`);
}

startServer().catch((error) => {
  console.error('❌ Error al iniciar servidor:', error);
  process.exit(1);
});