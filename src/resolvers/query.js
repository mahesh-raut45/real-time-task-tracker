import { tasks } from "../data/tasks.js";

export const Query = {
  tasks: (_, __, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    return tasks.filter((task) => task.userId === context.user.id);
  },
};
