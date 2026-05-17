import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    quantityAvailable: { type: Number, default: 0 }
  },
  { timestamps: true }
);

productSchema.index({ name: 'text' });

export default mongoose.model('Product', productSchema);
