import { prisma } from '../prisma/client';
import { hashPassword, comparePassword } from '../utils/password';
import { signToken } from '../utils/jwt';

export const registerUser = async (data: {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'student' | 'ambassador' | 'recruiter';
}) => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    const error = new Error('Email already in use') as any;
    error.statusCode = 400;
    throw error;
  }

  const passwordHash = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash,
      name: data.name,
      role: data.role
    }
  });

  const token = signToken({ userId: user.id, role: user.role as any });
  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    const error = new Error('Invalid credentials') as any;
    error.statusCode = 401;
    throw error;
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    const error = new Error('Invalid credentials') as any;
    error.statusCode = 401;
    throw error;
  }

  const token = signToken({ userId: user.id, role: user.role as any });
  return { user, token };
};
