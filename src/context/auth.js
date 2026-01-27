import jwt from "jsonwebtoken";

const SECRET = "SUPER_SECRET_KEY";

export const getContext = async ({ req }) => {
  const authHeader = req.headers.authorization || "";
  console.log("AUTH HEADER:", authHeader);

  if (authHeader.startsWith("Bearer ")) {
    const token = authHeader.replace("Bearer ", "");

    try {
      const user = jwt.verify(token, SECRET);
      return { user };
    } catch (err) {
      console.log("Invalid token");
      return { user: null };
    }
  }

  return { user: null };
};
