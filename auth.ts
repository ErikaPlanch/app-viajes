import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "3ft-754";

export const users = [
  {
    id: "1",
    email: "erika@ejemplo.com",
    password: "miPassword123",
  },
  {
    id: "2",
    email: "user@ejemplo.com",
    password: "password456",
  },
];

export function createToken(payload: { userId: string; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

export function findUserByEmail(email: string) {
  return users.find((user) => user.email === email);
}
