import { Schema, model, Document, Types } from 'mongoose';

export interface IStudentProfile extends Document {
  user?: Types.ObjectId;
  department: string;
  batch: string;
  rollNumber: string;
}

const studentProfileSchema = new Schema<IStudentProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', unique: true, sparse: true },
    department: { type: String, required: true },
    batch: { type: String, required: true },
    rollNumber: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

export const StudentProfile = model<IStudentProfile>('StudentProfile', studentProfileSchema);
