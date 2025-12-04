import { Schema, model, Document, Types } from 'mongoose';

export interface IReward extends Document {
  student: Types.ObjectId;
  week: string;
  position: 1 | 2 | 3;
  certificateUrl?: string;
}

const rewardSchema = new Schema<IReward>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    week: { type: String, required: true },
    position: { type: Number, enum: [1, 2, 3], required: true },
    certificateUrl: String
  },
  { timestamps: true }
);

export const Reward = model<IReward>('Reward', rewardSchema);
