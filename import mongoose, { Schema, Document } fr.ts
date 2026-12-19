import mongoose, { Schema, Document } from 'mongoose';

// 1. Define the allowed difficulty levels
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface IWorkshop extends Document {
  title: string;
  seats: number;
  level: DifficultyLevel; // Add the new field
}

// 2. Update the Mongoose Schema
const workshopSchema = new Schema<IWorkshop>({
  title: { 
    type: String, 
    required: true 
  },
  seats: { 
    type: Number, 
    required: true 
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'], // Rejects unsupported values
    default: 'beginner',                            // Defaults when omitted
    required: true
  }
});

export const Workshop = mongoose.model<IWorkshop>('Workshop', workshopSchema);