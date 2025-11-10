const taskModel = require('../models/taskModel');

const resolvers = {
    Query: {
        getAllTasks: () =>
            taskModel.getAllTasks(),
        getTaskById: (_, {id}) => taskModel.getTaskById(id)
    },
    Mutation: {
        createTask: (_, {name, description}) => taskModel.createTask(name, description),
        updateTask: (_, {id, name, description, completed}) => taskModel.updateTask(id, name, description, completed),
        deleteTask: (_, {id}) => taskModel.deleteTask(id)
    }
}

module.exports = resolvers;