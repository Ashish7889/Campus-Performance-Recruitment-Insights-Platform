import { Schema, model, Document, Types } from 'mongoose';

export interface IRecruiterProfile extends Document {
  user: Types.ObjectId;
  company: string;
  departmentInterest: string[];
}

const recruiterProfileSchema = new Schema<IRecruiterProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    company: { type: String, required: true },
    departmentInterest: { type: [String], default: [] }
  },
  { timestamps: true }
);

export const RecruiterProfile = model<IRecruiterProfile>(
  'RecruiterProfile',
  recruiterProfileSchema
);
