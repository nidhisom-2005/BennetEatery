import mongoose, { Schema, Document } from 'mongoose';

export interface IMenuItem extends Document {
  outletId: mongoose.Types.ObjectId;
  name: string;
  price: number;
  available: boolean;
}

const menuItemSchema = new Schema<IMenuItem>(
  {
    outletId: { type: Schema.Types.ObjectId, ref: 'Outlet', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const MenuItem = mongoose.model<IMenuItem>('MenuItem', menuItemSchema);
