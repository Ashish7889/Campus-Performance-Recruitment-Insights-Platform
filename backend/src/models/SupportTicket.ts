import { Schema, model, Document, Types } from 'mongoose';

export type TicketStatus = 'open' | 'in_progress' | 'resolved';

export interface ISupportTicket extends Document {
  student: Types.ObjectId;
  subject: string;
  message: string;
  status: TicketStatus;
  adminReply?: string;
}

const supportTicketSchema = new Schema<ISupportTicket>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'resolved'],
      default: 'open'
    },
    adminReply: String
  },
  { timestamps: true }
);

export const SupportTicket = model<ISupportTicket>('SupportTicket', supportTicketSchema);
