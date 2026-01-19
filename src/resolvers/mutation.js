import { tasks } from "../data/tasks.js";

export const Mutation = {
  createTask: (_, { title }, context) => {
    if (context.user) {
      throw new Error("Not authenticated");
    }

    const newTask = {
      id: String(tasks.length + 1),
      title,
      status: "TODO",
      userId: context.user.id,
    };

    tasks.push(newTask);
    return newTask;
  },

  updateTaskStatus: (_, { id, status }) => {
    const task = tasks.find((t) => t.id === id);

    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }

    task.status = status;
    return task;
  },
};
