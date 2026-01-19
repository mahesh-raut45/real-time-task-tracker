import { users } from "../data/users.js"

export const Task = {
    createdBy: (parent) => {
        return users.find((user) => user.id === parent.userId);
    },
};