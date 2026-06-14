import mongoose, { Schema, Document } from 'mongoose';

export interface IMenuItem extends Document {
  name: string;
  category: 'starter' | 'main' | 'dessert' | 'drink';
  description: string;
  price: number;
  image: string;
  isPopular: boolean;
  createdAt: Date;
}

const MenuItemSchema = new Schema<IMenuItem>(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['starter', 'main', 'dessert', 'drink'],
    },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, default: '' },
    isPopular: { type: Boolean, default: false },
  },
  { timestamps: true }
);

MenuItemSchema.index({ category: 1 });
MenuItemSchema.index({ createdAt: -1 });

export default mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);