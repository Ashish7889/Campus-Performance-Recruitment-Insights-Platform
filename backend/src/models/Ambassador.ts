import { Schema, model, Document, Types } from 'mongoose';

export interface IAmbassador extends Document {
  student: Types.ObjectId;
  isNominated: boolean;
  tasksCompleted: number;
  directDeepDiveAccess: boolean;
}

const ambassadorSchema = new Schema<IAmbassador>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true, unique: true },
    isNominated: { type: Boolean, default: false },
    tasksCompleted: { type: Number, default: 0 },
    directDeepDiveAccess: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Ambassador = model<IAmbassador>('Ambassador', ambassadorSchema);
