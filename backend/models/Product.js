import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    basePrice: { type: Number, required: true },
    imageUrl: { type: String, optional: true },
    options: [
      {
        optionName: { type: String, required: true },
        choices: [
          {
            value: { type: String, required: true },
            priceModifier: { type: Number, default: 0 },
          },
        ],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
