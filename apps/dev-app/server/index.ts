import { createYoga } from '@graphql-yoga/node';
import { createServer } from 'http';
import { schema } from './schema/schema.js';
import { initDatabase } from './db/database.js';

// Initialize database
initDatabase();

const yoga = createYoga({
  schema,
  graphiql: true, // GraphQL Playground for development
  cors: {
    origin: ['http://localhost:5173'], // Allow requests from the frontend
    credentials: true,
  },
});

const server = createServer(yoga);

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚀 GraphQL Server running on http://localhost:${PORT}/graphql`);
  console.log(`📚 GraphQL Playground: http://localhost:${PORT}/graphql`);
});

