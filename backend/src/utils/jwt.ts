import jwt, { Secret } from 'jsonwebtoken';
import { env } from '../config/env';

export type UserRole = 'admin' | 'student' | 'ambassador' | 'recruiter';

export interface JwtPayload {
  userId: number;
  role: UserRole;
}

// Use a relaxed typing here to avoid over-constraining jsonwebtoken's overloaded signatures.
export const signToken = (payload: JwtPayload): string =>
  (jwt.sign as any)(payload, env.jwtSecret as Secret, { expiresIn: env.jwtExpiresIn });

export const verifyToken = (token: string): JwtPayload =>
  jwt.verify(token, env.jwtSecret as Secret) as JwtPayload;
