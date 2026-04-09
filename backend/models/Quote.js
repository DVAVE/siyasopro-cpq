import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema(
  {
    quoteNumber: { type: String, required: true, unique: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    selectedOptions: { type: Object, required: true },
    totalPrice: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    customerInfo: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
      company: { type: String },
    },
  },
  { timestamps: true }
);

// Create index for efficient queries
quoteSchema.index({ createdAt: -1 });
quoteSchema.index({ quoteNumber: 1 });

export default mongoose.model('Quote', quoteSchema);
