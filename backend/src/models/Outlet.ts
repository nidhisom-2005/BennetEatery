import mongoose, { Schema, Document } from 'mongoose';

export interface IOutlet extends Document {
  name: string;
  location: string;
  isOpen: boolean;
  vendorId?: mongoose.Types.ObjectId;
}

const outletSchema = new Schema<IOutlet>(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    isOpen: { type: Boolean, default: true },
    vendorId: { type: Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export const Outlet = mongoose.model<IOutlet>('Outlet', outletSchema);
