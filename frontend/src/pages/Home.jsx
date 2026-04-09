import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductSelector from '../components/ProductSelector';
import OptionsPanel from '../components/OptionsPanel';
import QuoteGenerator from '../components/QuoteGenerator';
import { calculatePrice } from '../services/api';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [options, setOptions] = useState({});
  const [pricing, setPricing] = useState(null);
  const [loading, setLoading] = useState(false);

  // Calculate price when product or options change (for QuoteGenerator compatibility)
  useEffect(() => {
    if (!selectedProduct) {
      setPricing(null);
      return;
    }

    const fetchPrice = async () => {
      try {
        setLoading(true);
        const response = await calculatePrice({
          productId: selectedProduct.name,
          selectedOptions: options,
        });
        setPricing(response.data);
      } catch (error) {
        console.error('Failed to calculate price:', error);
        setPricing(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPrice();
  }, [selectedProduct, options]);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setOptions({});
    setPricing(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm" role="banner">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-blue-600">SiyasoPro</h1>
              <p className="text-sm text-gray-600">Configure • Price • Quote</p>
            </div>
            <Link
              to="/quotes"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              aria-label="View saved quotes"
            >
              View Quotes
            </Link>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" role="main">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Step 1: Product Selection */}
          <section aria-labelledby="product-selection-heading">
            <ProductSelector
              selectedProduct={selectedProduct}
              onProductSelect={handleProductSelect}
            />
          </section>

          {/* Step 2: Options and Pricing (only shown after product selection) */}
          {selectedProduct && (
            <section aria-labelledby="options-pricing-heading">
              <OptionsPanel
                product={selectedProduct}
                onOptionsChange={setOptions}
              />
            </section>
          )}

          {/* Step 3: Quantity (only shown after product selection) */}
          {selectedProduct && (
            <section aria-labelledby="quantity-heading" className="card">
              <h2 id="quantity-heading" className="text-xl font-semibold mb-4">Quantity</h2>
              <div className="flex items-center space-x-4">
                <label htmlFor="quantity-input" className="form-label">
                  Number of items:
                </label>
                <input
                  id="quantity-input"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="form-input w-24"
                  aria-describedby="quantity-help"
                />
              </div>
              <p id="quantity-help" className="text-sm text-gray-500 mt-2">
                Minimum quantity: 1
              </p>
            </section>
          )}

          {/* Step 4: Quote Generation (only shown after pricing is calculated) */}
          {selectedProduct && pricing && !loading && (
            <section aria-labelledby="quote-generation-heading">
              <QuoteGenerator
                product={selectedProduct}
                selectedOptions={options}
                totalPrice={pricing.totalPrice}
                pricing={pricing}
                quantity={quantity}
              />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
