import { useState, useEffect } from 'react';
import { calculatePrice } from '../services/api';

export default function OptionsPanel({ product, onOptionsChange }) {
  const [options, setOptions] = useState({});
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Reset options when product changes
  useEffect(() => {
    setOptions({});
    setPricing(null);
    setError(null);
  }, [product]);

  // Calculate price when options change
  useEffect(() => {
    if (!product || Object.keys(options).length === 0) {
      setPricing(null);
      return;
    }

    const fetchPrice = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await calculatePrice({
          productId: product.name,
          selectedOptions: options,
        });
        setPricing(response.data);
      } catch (err) {
        console.error('Failed to calculate price:', err);
        setError('Failed to calculate price. Please try again.');
        setPricing(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPrice();
  }, [product, options]);

  const handleChange = (optionName, value) => {
    const updated = { ...options, [optionName]: value };
    setOptions(updated);
    onOptionsChange(updated); // Keep for parent component awareness
  };

  if (!product) {
    return (
      <div className="card">
        <p className="text-gray-500 text-center">Select a product to see options</p>
      </div>
    );
  }

  if (!product.options || product.options.length === 0) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Product Options</h2>
        <p className="text-gray-500 text-center">No options available for this product</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Product Options</h2>

      <div className="space-y-4">
        {product.options.map((optionGroup, index) => (
          <div key={index}>
            <label className="form-label">{optionGroup.optionName}</label>

            {/* Radio buttons for options with 2-3 choices */}
            {optionGroup.choices.length <= 3 ? (
              <div className="space-y-2">
                {optionGroup.choices.map((choice, choiceIndex) => (
                  <label key={choiceIndex} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name={optionGroup.optionName}
                      value={choice.value}
                      checked={options[optionGroup.optionName] === choice.value}
                      onChange={(e) => handleChange(optionGroup.optionName, e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm">
                      {choice.value}
                      {choice.priceModifier !== 0 && (
                        <span className={`ml-2 ${choice.priceModifier > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ({choice.priceModifier > 0 ? '+' : ''}${choice.priceModifier})
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            ) : (
              /* Select dropdown for options with 4+ choices */
              <select
                value={options[optionGroup.optionName] || ''}
                onChange={(e) => handleChange(optionGroup.optionName, e.target.value)}
                className="form-input"
              >
                <option value="">
                  Select {optionGroup.optionName.toLowerCase()}...
                </option>
                {optionGroup.choices.map((choice, choiceIndex) => (
                  <option key={choiceIndex} value={choice.value}>
                    {choice.value}
                    {choice.priceModifier !== 0 &&
                      ` (${choice.priceModifier > 0 ? '+' : ''}$${choice.priceModifier})`
                    }
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>

      {/* Selected Options Summary */}
      {Object.keys(options).length > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-sm text-gray-700 mb-2">Selected Options:</h3>
          <div className="text-sm text-gray-600">
            {Object.entries(options).map(([optionName, value]) => (
              <div key={optionName} className="flex justify-between">
                <span>{optionName}:</span>
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pricing Display */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-sm text-blue-700 mb-3">Price Calculation</h3>

        {loading && (
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm text-blue-600">Calculating price...</span>
          </div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">
            {error}
          </div>
        )}

        {pricing && !loading && !error && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Base Price:</span>
              <span className="font-medium">${pricing.basePrice.toFixed(2)}</span>
            </div>

            {pricing.modifiers && pricing.modifiers.length > 0 && (
              <div className="space-y-1">
                {pricing.modifiers.map((modifier, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">
                      {modifier.optionName} ({modifier.choice}):
                    </span>
                    <span className={`font-medium ${modifier.modifier > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {modifier.modifier > 0 ? '+' : ''}${modifier.modifier.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-blue-300 pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-blue-700">Total Price:</span>
                <span className="text-2xl font-bold text-blue-600">
                  ${pricing.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}

        {Object.keys(options).length === 0 && !loading && (
          <p className="text-sm text-gray-500">Select options to see pricing</p>
        )}
      </div>
    </div>
  );
}
