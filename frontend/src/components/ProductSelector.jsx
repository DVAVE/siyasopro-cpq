import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';

export default function ProductSelector({ selectedProduct, onProductSelect }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterText, setFilterText] = useState('');

  // Fetch products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const response = await getProducts();
        setProducts(response.data || []);
      } catch (err) {
        console.error('Failed to load products:', err);
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filter products based on search text
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(filterText.toLowerCase()) ||
      product.category.toLowerCase().includes(filterText.toLowerCase())
  );

  if (loading) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Choose Product</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-300 h-32 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Choose Product</h2>
        <div className="text-center py-8">
          <p className="text-red-600 mb-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-secondary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Choose Product</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={filterText}
        onChange={(e) => setFilterText(e.target.value)}
        className="form-input mb-6"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <button
            key={product._id || product.name}
            onClick={() => onProductSelect(product)}
            className={`p-4 border-2 rounded-lg text-left transition-all hover:shadow-md ${
              selectedProduct && selectedProduct.name === product.name
                ? 'border-blue-600 bg-blue-50 shadow-md'
                : 'border-gray-200 hover:border-blue-400'
            }`}
          >
            {product.imageUrl && (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-24 object-cover rounded-md mb-3"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            )}
            <h3 className="font-semibold text-lg text-gray-900 mb-1">
              {product.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2 capitalize">
              {product.category}
            </p>
            <p className="text-blue-600 font-bold text-lg">
              ${product.basePrice}
            </p>
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 && products.length > 0 && (
        <p className="text-gray-500 text-center py-4">
          No products match your search
        </p>
      )}

      {products.length === 0 && !loading && (
        <p className="text-gray-500 text-center py-4">
          No products available
        </p>
      )}
    </div>
  );
}
