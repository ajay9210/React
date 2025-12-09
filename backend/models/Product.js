import mongoose from 'mongoose';

const VariantSchema = new mongoose.Schema({
  sku: { type: String, required: true, trim: true, unique: true },
  color: { type: String, required: true, trim: true },
  size: { type: String, required: true, enum: ['XS','S','M','L','XL','XXL'] },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 0 },
  image: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  brand: { type: String },
  category: { type: String, default: 'T-Shirt' },
  tags: [{ type: String }],
  images: [{ type: String }],
  basePrice: { type: Number, required: true },
  variants: [VariantSchema],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

ProductSchema.index({ title: 'text', description: 'text', brand: 'text', tags: 'text' });

const Product = mongoose.model('Product', ProductSchema);
export default Product;
