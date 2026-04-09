import Pricing from '../models/Pricing.js';
import Product from '../models/Product.js';

export const calculatePrice = async (req, res, next) => {
  try {
    const { productId, quantity, material, size, customizations } = req.body;

    if (!productId || !quantity) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const product = await Product.findOne({ id: productId });
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const pricingRules = await Pricing.findOne({ productId });

    let price = product.basePrice;
    const breakdown = [`Base price: $${price.toFixed(2)}`];

    // Apply material modifier
    if (material && pricingRules?.materialModifiers?.[material]) {
      const modifier = pricingRules.materialModifiers[material];
      const cost = price * (modifier - 1);
      price *= modifier;
      breakdown.push(`Material (${material}): +$${cost.toFixed(2)}`);
    }

    // Apply complexity
    if (customizations?.complexity && pricingRules?.complexityFactors?.[customizations.complexity]) {
      const factor = pricingRules.complexityFactors[customizations.complexity];
      const cost = product.basePrice * (factor - 1);
      price = product.basePrice * factor;
      breakdown.push(`Complexity (${customizations.complexity}): +$${cost.toFixed(2)}`);
    }

    // Apply quantity discount
    let discount = 0;
    if (pricingRules?.quantityDiscounts) {
      const rule = pricingRules.quantityDiscounts.find(
        (r) => quantity >= r.min && quantity <= r.max
      );
      if (rule) discount = rule.discount;
    }

    const discountAmount = price * discount;
    price *= 1 - discount;

    if (discount > 0) {
      breakdown.push(`Quantity discount (${(discount * 100).toFixed(0)}%): -$${discountAmount.toFixed(2)}`);
    }

    const subtotal = price * quantity;
    breakdown.push(`Subtotal (${quantity}x): $${subtotal.toFixed(2)}`);

    res.json({
      basePrice: product.basePrice,
      modifiers: {
        material: material ? 1.2 : 1.0,
        complexity: 1.0,
        quantity: 1 - discount,
      },
      subtotal,
      total: subtotal,
      breakdown,
    });
  } catch (error) {
    next(error);
  }
};

export const getPricingRules = async (req, res, next) => {
  try {
    const rules = await Pricing.find();
    res.json(rules);
  } catch (error) {
    next(error);
  }
};
