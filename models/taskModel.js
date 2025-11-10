const tasks = [
    {id: '1', name: 'Tarea 1', description: "Descripción de la tarea 1", completed: false, createdAt: new Date(), deleted: false},
    {id: '2', name: 'Tarea 2', description: "Descripción de la tarea 2", completed: false, createdAt: new Date(), deleted: false},
]

function getAllTasks() {
    return tasks.filter(task => !task.deleted);
}

function getTaskById(id) {
    const task = tasks.find(task => task.id === id);
    return task && !task.deleted ? task : null;
}

function createTask(name, description){
    const maxId = tasks.reduce((max, task) => Math.max(Number(task.id), max), 0);
    const newTask = {
        id: (maxId + 1).toString(),
        name: name,
        description: description,
        completed: false,
        createdAt: new Date(),
        deleted: false,
    };
    tasks.push(newTask);
    return newTask;
}

function updateTask(id, name, description, completed){
    const task = getTaskById(id);
    if (task) {
        if (name !== undefined && name !== null) {
            task.name = name;
        }
        if (description !== undefined && description !== null) {
            task.description = description;
        }
        if (completed !== undefined) {
            task.completed = completed;
        }
        return task;
    }
    return null;
}

function deleteTask(id){
    const task = getTaskById(id);
    if (task) {
        task.deleted = true;
        return task;
    }
    return null;
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
}