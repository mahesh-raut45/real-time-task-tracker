import { tasks } from "../data/tasks.js";
import crypto from "crypto";
import { users } from "../data/users.js";
import jwt from "jsonwebtoken";

const SECRET = "SUPER_SECRET_KEY";

export const Mutation = {
  // Auth
  register: (_, { name, email, password }) => {
      console.log("REGISTER CALLED", name, email);

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    const newUser = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    };

    users.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, name: newUser.name },
      SECRET,
      { expiresIn: "1d" },
    );

    return {
      token,
      user: newUser,
    };
  },

  login: (_, { email, password }) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error("Invalid credentials");
    }

     const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name },
      SECRET,
      { expiresIn: "1d" }
    );

    return {
      token,
      user,
    };
  },


  createTask: (_, { title }, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const newTask = {
      id: crypto.randomUUID(),
      title,
      status: "TODO",
      userId: context.user.id,
    };

    tasks.push(newTask);
    return newTask;
  },

  updateTaskStatus: (_, { id, status }, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const task = tasks.find((t) => t.id === id);
    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }

    task.status = status;
    return task;
  },

  deleteTask: (_, { id }, context) => {
    if (!context.user) {
      throw new Error("Not authenticated");
    }

    const taskIndex = tasks.findIndex((t) => t.id === id);
    if (taskIndex === -1) {
      throw new Error(`Task with id ${id} not found`);
    }

    tasks.splice(taskIndex, 1);
    return true;
  },
};
