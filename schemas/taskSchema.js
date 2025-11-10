const { gql } = require('apollo-server');

const typeDefs = gql `
    """ Definición del esquema de tareas """
    type Task {
        id: ID!
        name: String!
        description: String
        completed: Boolean!
        createdAt: String!
        deleted: Boolean!
    }
    """ Definición de las consultas obtener tareas """
    type Query {
        getAllTasks: [Task]
        getTaskById(id: ID!): Task
    }

    """ Crear una nueva tarea """
    type Mutation {
        createTask(name: String!, description: String!): Task!
        updateTask(id: ID!, name: String, description: String, completed: Boolean): Task
        deleteTask(id: ID!): Task
    }
`;

module.exports = typeDefs;
