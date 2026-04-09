import { calculatePrice } from './pricingEngine.js';

describe('Pricing Engine - calculatePrice', () => {
  // Sample product: Wooden Chair
  const woodenChair = {
    name: 'Wooden Chair',
    category: 'furniture',
    basePrice: 250,
    options: [
      {
        optionName: 'Size',
        choices: [
          { value: 'Small', priceModifier: 0 },
          { value: 'Medium', priceModifier: 50 },
          { value: 'Large', priceModifier: 100 },
        ],
      },
      {
        optionName: 'Wood Type',
        choices: [
          { value: 'Pine', priceModifier: 0 },
          { value: 'Oak', priceModifier: 150 },
          { value: 'Mahogany', priceModifier: 300 },
          { value: 'Walnut', priceModifier: 350 },
        ],
      },
      {
        optionName: 'Cushion',
        choices: [
          { value: 'None', priceModifier: 0 },
          { value: 'Fabric Cushion', priceModifier: 75 },
          { value: 'Leather Cushion', priceModifier: 150 },
        ],
      },
    ],
  };

  // Sample product: Steel Gate
  const steelGate = {
    name: 'Steel Gate',
    category: 'metalwork',
    basePrice: 800,
    options: [
      {
        optionName: 'Width',
        choices: [
          { value: '3ft', priceModifier: 0 },
          { value: '4ft', priceModifier: 200 },
          { value: '6ft', priceModifier: 400 },
          { value: '8ft', priceModifier: 600 },
        ],
      },
      {
        optionName: 'Height',
        choices: [
          { value: '4ft', priceModifier: 0 },
          { value: '5ft', priceModifier: 150 },
          { value: '6ft', priceModifier: 250 },
          { value: '7ft', priceModifier: 350 },
        ],
      },
      {
        optionName: 'Lock Type',
        choices: [
          { value: 'Basic Latch', priceModifier: 0 },
          { value: 'Padlock Compatible', priceModifier: 100 },
          { value: 'Electronic Lock', priceModifier: 500 },
        ],
      },
    ],
  };

  // Sample product: Custom T-shirt
  const customTshirt = {
    name: 'Custom T-shirt',
    category: 'textiles',
    basePrice: 25,
    options: [
      {
        optionName: 'Size',
        choices: [
          { value: 'XS', priceModifier: 0 },
          { value: 'S', priceModifier: 0 },
          { value: 'M', priceModifier: 0 },
          { value: 'L', priceModifier: 5 },
          { value: 'XL', priceModifier: 10 },
          { value: 'XXL', priceModifier: 15 },
        ],
      },
      {
        optionName: 'Colour',
        choices: [
          { value: 'White', priceModifier: 0 },
          { value: 'Black', priceModifier: 2 },
          { value: 'Red', priceModifier: 3 },
          { value: 'Blue', priceModifier: 3 },
          { value: 'Custom Colour', priceModifier: 8 },
        ],
      },
      {
        optionName: 'Print Type',
        choices: [
          { value: 'No Print', priceModifier: 0 },
          { value: 'Screen Print', priceModifier: 10 },
          { value: 'Embroidery', priceModifier: 20 },
          { value: 'Full Sublimation', priceModifier: 25 },
        ],
      },
    ],
  };

  describe('Basic pricing', () => {
    test('should return base price when no options selected', () => {
      const result = calculatePrice(woodenChair, {});
      expect(result.finalPrice).toBe(250);
      expect(result.basePrice).toBe(250);
      expect(result.modifiers).toHaveLength(0);
    });

    test('should apply single option modifier correctly', () => {
      const result = calculatePrice(woodenChair, { Size: 'Medium' });
      expect(result.finalPrice).toBe(250 + 50);
      expect(result.finalPrice).toBe(300);
      expect(result.modifiers).toHaveLength(1);
      expect(result.modifiers[0]).toEqual({
        optionName: 'Size',
        choice: 'Medium',
        modifier: 50,
      });
    });

    test('should apply multiple option modifiers correctly', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Large',
        'Wood Type': 'Oak',
      });
      expect(result.finalPrice).toBe(250 + 100 + 150);
      expect(result.finalPrice).toBe(500);
      expect(result.modifiers).toHaveLength(2);
    });
  });

  describe('Wooden Chair pricing', () => {
    test('should calculate price: Small, Pine, None', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Small',
        'Wood Type': 'Pine',
        Cushion: 'None',
      });
      expect(result.finalPrice).toBe(250);
    });

    test('should calculate price: Large, Mahogany, Leather', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Large',
        'Wood Type': 'Mahogany',
        Cushion: 'Leather Cushion',
      });
      expect(result.finalPrice).toBe(250 + 100 + 300 + 150);
      expect(result.finalPrice).toBe(800);
    });

    test('should calculate price: Medium, Walnut, Fabric', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Medium',
        'Wood Type': 'Walnut',
        Cushion: 'Fabric Cushion',
      });
      expect(result.finalPrice).toBe(250 + 50 + 350 + 75);
      expect(result.finalPrice).toBe(725);
    });
  });

  describe('Steel Gate pricing', () => {
    test('should calculate price: 3ft, 4ft, Basic Latch', () => {
      const result = calculatePrice(steelGate, {
        Width: '3ft',
        Height: '4ft',
        'Lock Type': 'Basic Latch',
      });
      expect(result.finalPrice).toBe(800);
    });

    test('should calculate price: 8ft, 7ft, Electronic Lock', () => {
      const result = calculatePrice(steelGate, {
        Width: '8ft',
        Height: '7ft',
        'Lock Type': 'Electronic Lock',
      });
      expect(result.finalPrice).toBe(800 + 600 + 350 + 500);
      expect(result.finalPrice).toBe(2250);
    });

    test('should calculate price: 6ft, 5ft, Padlock Compatible', () => {
      const result = calculatePrice(steelGate, {
        Width: '6ft',
        Height: '5ft',
        'Lock Type': 'Padlock Compatible',
      });
      expect(result.finalPrice).toBe(800 + 400 + 150 + 100);
      expect(result.finalPrice).toBe(1450);
    });
  });

  describe('Custom T-shirt pricing', () => {
    test('should calculate price: M, White, No Print', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'M',
        Colour: 'White',
        'Print Type': 'No Print',
      });
      expect(result.finalPrice).toBe(25);
    });

    test('should calculate price: XL, Black, Screen Print', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'XL',
        Colour: 'Black',
        'Print Type': 'Screen Print',
      });
      expect(result.finalPrice).toBe(25 + 10 + 2 + 10);
      expect(result.finalPrice).toBe(47);
    });

    test('should calculate price: XXL, Custom Colour, Full Sublimation', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'XXL',
        Colour: 'Custom Colour',
        'Print Type': 'Full Sublimation',
      });
      expect(result.finalPrice).toBe(25 + 15 + 8 + 25);
      expect(result.finalPrice).toBe(73);
    });

    test('should calculate price: L, Red, Embroidery', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'L',
        Colour: 'Red',
        'Print Type': 'Embroidery',
      });
      expect(result.finalPrice).toBe(25 + 5 + 3 + 20);
      expect(result.finalPrice).toBe(53);
    });
  });

  describe('Edge cases and error handling', () => {
    test('should throw error when product is null', () => {
      expect(() => calculatePrice(null, {})).toThrow('Product is required');
    });

    test('should throw error when product has no basePrice', () => {
      const invalidProduct = { name: 'Test', options: [] };
      expect(() => calculatePrice(invalidProduct, {})).toThrow(
        'Product must have a valid basePrice'
      );
    });

    test('should handle non-existent option selection', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Non-existent',
      });
      // Should not apply modifier for non-existent choice
      expect(result.finalPrice).toBe(250);
      expect(result.modifiers).toHaveLength(0);
    });

    test('should handle partial selections', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Large',
        // Wood Type not selected
        Cushion: 'Fabric Cushion',
      });
      expect(result.finalPrice).toBe(250 + 100 + 75);
      expect(result.finalPrice).toBe(425);
      expect(result.modifiers).toHaveLength(2);
    });

    test('should handle empty selectedOptions', () => {
      const result = calculatePrice(woodenChair, {});
      expect(result.finalPrice).toBe(250);
      expect(result.modifiers).toHaveLength(0);
    });

    test('should handle undefined selectedOptions', () => {
      const result = calculatePrice(woodenChair);
      expect(result.finalPrice).toBe(250);
      expect(result.modifiers).toHaveLength(0);
    });

    test('should handle product with no options', () => {
      const simpleProduct = {
        name: 'Simple Product',
        basePrice: 100,
        options: [],
      };
      const result = calculatePrice(simpleProduct, { anyOption: 'any' });
      expect(result.finalPrice).toBe(100);
    });

    test('should handle products with null options', () => {
      const productNoOptions = {
        name: 'No Options Product',
        basePrice: 150,
        options: null,
      };
      const result = calculatePrice(productNoOptions, {});
      expect(result.finalPrice).toBe(150);
    });
  });

  describe('Breakdown formatting', () => {
    test('should generate correct breakdown with modifiers', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'L',
        Colour: 'Black',
        'Print Type': 'Screen Print',
      });
      expect(result.breakdown).toContain('Base price: $25.00');
      expect(result.breakdown.some((line) => line.includes('Size'))).toBe(true);
      expect(result.breakdown.some((line) => line.includes('Colour'))).toBe(true);
      expect(result.breakdown.some((line) => line.includes('Print Type'))).toBe(
        true
      );
      expect(result.breakdown[result.breakdown.length - 1]).toContain('Total:');
    });

    test('should include all modifiers in breakdown', () => {
      const result = calculatePrice(steelGate, {
        Width: '6ft',
        Height: '6ft',
        'Lock Type': 'Electronic Lock',
      });
      expect(result.breakdown).toContain('Base price: $800.00');
      expect(result.breakdown.length).toBeGreaterThan(1);
      expect(result.breakdown[result.breakdown.length - 1]).toBe(
        `Total: $${result.finalPrice.toFixed(2)}`
      );
    });

    test('should not include zero modifiers in breakdown', () => {
      const result = calculatePrice(woodenChair, {
        Size: 'Small',
        'Wood Type': 'Pine',
        Cushion: 'None',
      });
      // Only base price and total should be in breakdown (no modifiers added)
      expect(result.breakdown).toContain('Base price: $250.00');
      expect(result.breakdown[result.breakdown.length - 1]).toContain('Total:');
    });
  });

  describe('Precision and rounding', () => {
    test('should handle decimal calculations correctly', () => {
      const productWithDecimals = {
        name: 'Decimal Test',
        basePrice: 10.5,
        options: [
          {
            optionName: 'Option',
            choices: [{ value: 'Choice', priceModifier: 5.25 }],
          },
        ],
      };
      const result = calculatePrice(productWithDecimals, {
        Option: 'Choice',
      });
      expect(result.finalPrice).toBe(15.75);
    });

    test('should format prices with 2 decimal places', () => {
      const result = calculatePrice(customTshirt, {
        Size: 'XL',
        Colour: 'Red',
        'Print Type': 'Embroidery',
      });
      const totalLine = result.breakdown[result.breakdown.length - 1];
      expect(totalLine).toMatch(/\$\d+\.\d{2}/);
    });
  });
});
