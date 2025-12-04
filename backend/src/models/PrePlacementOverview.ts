import { Schema, model, Document } from 'mongoose';

export interface IPrePlacementOverview extends Document {
  content: string;
}

const prePlacementOverviewSchema = new Schema<IPrePlacementOverview>(
  {
    content: { type: String, required: true }
  },
  { timestamps: true }
);

export const PrePlacementOverview = model<IPrePlacementOverview>(
  'PrePlacementOverview',
  prePlacementOverviewSchema
);
