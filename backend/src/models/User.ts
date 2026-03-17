import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'student' | 'vendor' | 'admin';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student', 'vendor', 'admin'], default: 'student' }
  },
  { timestamps: true }
);

export const User = mongoose.model<IUser>('User', userSchema);
