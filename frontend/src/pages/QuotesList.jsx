import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getQuotes } from '../services/api'; // Placeholder for future implementation

export default function QuotesList() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadQuotes = async () => {
      try {
        const response = await getQuotes();
        setQuotes(response.data || []);
      } catch (err) {
        // For now, show empty state since getQuotes API may not be implemented yet
        setQuotes([]);
      } finally {
        setLoading(false);
      }
    };

    loadQuotes();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-3xl font-bold text-blue-600 hover:text-blue-700">
              SiyasoPro
            </Link>
            <p className="text-sm text-gray-600">Configure • Price • Quote</p>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Saved Quotes</h1>
            <Link
              to="/"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create New Quote
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading quotes...</p>
            </div>
          ) : error ? (
            <div className="card max-w-md mx-auto">
              <p className="text-red-600 text-center">{error}</p>
            </div>
          ) : quotes.length === 0 ? (
            <div className="card text-center py-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">No Quotes Saved Yet</h2>
              <p className="text-gray-600 mb-6">
                You haven't saved any quotes yet. Create your first quote to get started.
              </p>
              <Link
                to="/"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
              >
                Create Your First Quote
              </Link>
            </div>
          ) : (
            <div className="grid gap-6">
              {quotes.map((quote) => (
                <div key={quote._id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {quote.quoteNumber}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {quote.productId?.name || 'Unknown Product'} ({quote.quantity} {quote.quantity === 1 ? 'unit' : 'units'})
                      </p>
                      <p className="text-sm text-gray-500">
                        Created: {new Date(quote.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-blue-600">
                        ${quote.totalPrice.toFixed(2)}
                      </p>
                      <Link
                        to={`/quotes/${quote._id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}