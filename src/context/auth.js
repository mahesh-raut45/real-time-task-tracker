import { users } from '../data/users.js';

export const getContext = async ({ req }) => {
  const token = req.headers.authorization;

  if (token === 'token-123') {
    return { user: users[0] };
  }

  return {};
};
