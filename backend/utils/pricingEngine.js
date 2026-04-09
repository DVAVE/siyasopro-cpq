/**
 * Pricing Engine - Calculate product prices based on options selected
 * New schema: Works with product objects and flexible option choices with price modifiers
 */

/**
 * Calculate final price based on product and selected options
 * @param {Object} product - Product document from database with basePrice and options
 * @param {Object} selectedOptions - User selections: { optionName: 'choice value', ... }
 * @returns {Object} - { basePrice, modifiers: [], finalPrice, breakdown: [] }
 */
export function calculatePrice(product, selectedOptions = {}) {
  if (!product) {
    throw new Error('Product is required');
  }

  if (!product.basePrice || typeof product.basePrice !== 'number') {
    throw new Error('Product must have a valid basePrice');
  }

  let finalPrice = product.basePrice;
  const modifiers = [];
  const breakdown = [`Base price: $${product.basePrice.toFixed(2)}`];

  // Loop through product options and apply modifiers for selected choices
  if (product.options && Array.isArray(product.options)) {
    product.options.forEach((optionGroup) => {
      const selectedValue = selectedOptions[optionGroup.optionName];

      if (selectedValue) {
        // Find the matching choice in this option group
        const choice = optionGroup.choices.find((c) => c.value === selectedValue);

        if (choice && typeof choice.priceModifier === 'number') {
          const modifier = choice.priceModifier;
          finalPrice += modifier;

          modifiers.push({
            optionName: optionGroup.optionName,
            choice: selectedValue,
            modifier,
          });

          if (modifier !== 0) {
            breakdown.push(
              `${optionGroup.optionName} (${selectedValue}): ${modifier >= 0 ? '+' : ''}$${modifier.toFixed(2)}`
            );
          }
        }
      }
    });
  }

  breakdown.push(`Total: $${finalPrice.toFixed(2)}`);

  return {
    basePrice: product.basePrice,
    modifiers,
    finalPrice,
    breakdown,
  };
}

/**
 * Legacy function for backwards compatibility with old pricing rules
 */
const PRICING_RULES = {
  furniture: {
    basePrice: 500,
    materialModifiers: {
      wood: 1.0,
      metal: 1.5,
      plastic: 0.8,
    },
    complexityFactors: {
      simple: 1.0,
      standard: 1.3,
      complex: 1.8,
    },
  },
  metalwork: {
    basePrice: 1000,
    materialModifiers: {
      steel: 1.0,
      aluminum: 0.8,
      copper: 1.3,
      brass: 1.2,
    },
    complexityFactors: {
      simple: 1.0,
      standard: 1.5,
      complex: 2.0,
    },
  },
  textiles: {
    basePrice: 300,
    materialModifiers: {
      cotton: 1.0,
      'fabric-blend': 0.9,
      leather: 2.0,
      silk: 2.5,
    },
    complexityFactors: {
      simple: 1.0,
      standard: 1.2,
      complex: 1.5,
    },
  },
};

const QUANTITY_DISCOUNTS = [
  { min: 1, max: 5, discount: 0 },
  { min: 6, max: 10, discount: 0.05 },
  { min: 11, max: 25, discount: 0.1 },
  { min: 26, max: Infinity, discount: 0.15 },
];

export function calculatePriceByProductId(productId, quantity, options) {
  const rules = PRICING_RULES[productId];
  if (!rules) {
    throw new Error(`Product "${productId}" pricing rules not found`);
  }

  let price = rules.basePrice;
  const breakdown = [`Base price: $${price.toFixed(2)}`];

  // Apply material modifier
  if (options.material && rules.materialModifiers[options.material]) {
    const modifier = rules.materialModifiers[options.material];
    const cost = price * (modifier - 1);
    price *= modifier;
    breakdown.push(`Material (${options.material}): +$${cost.toFixed(2)}`);
  }

  // Apply complexity factor
  if (options.complexity && rules.complexityFactors[options.complexity]) {
    const factor = rules.complexityFactors[options.complexity];
    const cost = rules.basePrice * (factor - 1);
    price = rules.basePrice * factor;
    breakdown.push(`Complexity (${options.complexity}): +$${cost.toFixed(2)}`);
  }

  // Apply quantity discount
  let discountPercent = 0;
  const discountRule = QUANTITY_DISCOUNTS.find(
    (r) => quantity >= r.min && quantity <= r.max
  );
  if (discountRule) {
    discountPercent = discountRule.discount;
  }

  const discountAmount = price * discountPercent;
  price *= 1 - discountPercent;

  if (discountPercent > 0) {
    breakdown.push(
      `Quantity discount (${(discountPercent * 100).toFixed(0)}%): -$${discountAmount.toFixed(2)}`
    );
  }

  const subtotal = price * quantity;
  breakdown.push(`Subtotal (${quantity}x): $${subtotal.toFixed(2)}`);

  return {
    basePrice: rules.basePrice,
    unitPrice: price,
    subtotal,
    total: subtotal,
    breakdown,
  };
}

export function getProductPricingRules(productId) {
  return PRICING_RULES[productId] || null;
}

export function getAllPricingRules() {
  return PRICING_RULES;
}
