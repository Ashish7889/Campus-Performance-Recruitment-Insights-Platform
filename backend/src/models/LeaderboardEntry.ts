import { Schema, model, Document, Types } from 'mongoose';

export interface ILeaderboardEntry extends Document {
  student: Types.ObjectId;
  totalScore: number;
  badge: string;
  week: string;
  position: number;
}

const leaderboardEntrySchema = new Schema<ILeaderboardEntry>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    totalScore: { type: Number, required: true },
    badge: { type: String, required: true },
    week: { type: String, required: true },
    position: { type: Number, required: true }
  },
  { timestamps: true }
);

export const LeaderboardEntry = model<ILeaderboardEntry>('LeaderboardEntry', leaderboardEntrySchema);
