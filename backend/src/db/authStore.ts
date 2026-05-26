import bcrypt from 'bcryptjs';
import type { User, NewUser } from '../types.js';

const users: User[] = [];

export const authStore = {
  findByEmail(email: string): User | undefined {
    return users.find((u) => u.email === email);
  },

  async create(input: NewUser): Promise<User> {
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user: User = {
      id: crypto.randomUUID(),
      email: input.email,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    users.push(user);
    return user;
  },

  async verifyPassword(user: User, plaintext: string): Promise<boolean> {
    return bcrypt.compare(plaintext, user.passwordHash);
  },

  _reset(): void {
    users.length = 0;
  },
};
