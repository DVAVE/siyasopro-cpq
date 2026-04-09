import mongoose from 'mongoose';

const pricingRuleSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    materialModifiers: mongoose.Schema.Types.Mixed,
    complexityFactors: mongoose.Schema.Types.Mixed,
    quantityDiscounts: [
      {
        min: Number,
        max: Number,
        discount: Number,
      },
    ],
    weightModifier: { type: Number, default: 1.0 },
  },
  { timestamps: true }
);

export default mongoose.model('Pricing', pricingRuleSchema);
