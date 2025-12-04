import { Schema, model, Document, Types } from 'mongoose';

export type TestType = 'smart' | 'deepDive';

export interface ITestResult extends Document {
  student: Types.ObjectId;
  testType: TestType;
  score: number;
  maxScore: number;
  percentile?: number;
  passed: boolean;
  department: string;
  batch: string;
  recommendationTags?: string[];
}

const testResultSchema = new Schema<ITestResult>(
  {
    student: { type: Schema.Types.ObjectId, ref: 'StudentProfile', required: true },
    testType: { type: String, enum: ['smart', 'deepDive'], required: true },
    score: { type: Number, required: true },
    maxScore: { type: Number, required: true },
    percentile: Number,
    passed: { type: Boolean, required: true },
    department: { type: String, required: true },
    batch: { type: String, required: true },
    recommendationTags: [String]
  },
  { timestamps: true }
);

export const TestResult = model<ITestResult>('TestResult', testResultSchema);
