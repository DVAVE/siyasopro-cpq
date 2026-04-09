import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getQuote } from '../services/api';

export default function QuotePage() {
  const { id } = useParams();
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadQuote = async () => {
      try {
        const response = await getQuote(id);
        setQuote(response.data);
      } catch (err) {
        setError('Failed to load quote');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadQuote();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading quote...</p>
        </div>
      </div>
    );
  }

  if (error || !quote) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="card max-w-md w-full">
          <p className="text-red-600 text-center">{error || 'Quote not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">SiyasoPro Quote</h1>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-gray-600">Quote Number</p>
              <p className="font-mono text-lg">{quote.quoteNumber}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Date</p>
              <p>{new Date(quote.createdAt).toLocaleDateString()}</p>
            </div>
          </div>

          {quote.customerInfo && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h2 className="font-semibold mb-3">Customer Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Name</p>
                  <p>{quote.customerInfo.name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p>{quote.customerInfo.email}</p>
                </div>
                {quote.customerInfo.phone && (
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p>{quote.customerInfo.phone}</p>
                  </div>
                )}
                {quote.customerInfo.company && (
                  <div>
                    <p className="text-sm text-gray-600">Company</p>
                    <p>{quote.customerInfo.company}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mb-6 p-4 bg-blue-50 rounded-lg">
            <h2 className="font-semibold mb-3">Quote Details</h2>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Product:</span>
                <span className="font-medium">{quote.productId?.name || 'Unknown Product'}</span>
              </div>
              <div className="flex justify-between">
                <span>Quantity:</span>
                <span className="font-medium">{quote.quantity}</span>
              </div>
              {quote.selectedOptions && Object.keys(quote.selectedOptions).length > 0 && (
                <div>
                  <span className="font-medium">Selected Options:</span>
                  <div className="mt-1 text-sm text-gray-600">
                    {Object.entries(quote.selectedOptions).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <span>{key}:</span>
                        <span>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="border-t border-blue-300 pt-2 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Price:</span>
                  <span className="text-blue-600">${quote.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="btn-primary flex-1">Print Quote</button>
            <button className="btn-secondary flex-1">Download PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
}
