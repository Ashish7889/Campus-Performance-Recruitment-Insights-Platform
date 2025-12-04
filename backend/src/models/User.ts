import { Schema, model, Document } from 'mongoose';
import { UserRole } from '../utils/jwt';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  role: UserRole;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true },
    role: {
      type: String,
      enum: ['admin', 'student', 'ambassador', 'recruiter'],
      required: true
    }
  },
  { timestamps: true }
);

export const User = model<IUser>('User', userSchema);
