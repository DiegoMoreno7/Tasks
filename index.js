const { ApolloServer } = require('apollo-server');
const typeDefs = require('./schemas/taskSchema');
const resolvers = require('./controllers/taskController');

const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`Servidor corriendo en ${url}`);
});