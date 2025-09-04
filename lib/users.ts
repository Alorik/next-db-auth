export type User = {
  id: string;
  name: string;
  email: string;
  password: string; // hashed password
};

export const users: User[] = [];
