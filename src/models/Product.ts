import mongoose, { Schema, model, models } from 'mongoose';

const ProductSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  brand: { type: String, required: true },
  stock: { type: Number, required: true },
  image: { type: String, required: true },
  requiresPrescription: { type: Boolean, default: false },
}, { timestamps: true });

const Product = models.Product || model('Product', ProductSchema);
export default Product;