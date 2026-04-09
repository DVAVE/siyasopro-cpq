export default function PriceDisplay({ pricing, loading }) {
  if (loading) {
    return (
      <div className="sticky top-8 card border-2 border-gray-200">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded mb-4"></div>
          <div className="h-4 bg-gray-300 rounded mb-3"></div>
          <div className="h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  if (!pricing) {
    return (
      <div className="sticky top-8 card">
        <p className="text-gray-500 text-center">Select a product to see pricing</p>
      </div>
    );
  }

  return (
    <div className="sticky top-8 card border-2 border-green-500 bg-gradient-to-br from-green-50 to-white">
      <h2 className="text-xl font-semibold mb-4 text-green-700">Price Summary</h2>

      <div className="space-y-3 mb-6">
        {pricing.breakdown.map((line, idx) => {
          const [label, value] = line.split(':');
          return (
            <div key={idx} className="flex justify-between text-sm text-gray-700">
              <span>{label.trim()}</span>
              <span className="font-mono font-semibold text-gray-900">{value.trim()}</span>
            </div>
          );
        })}
      </div>

      <div className="border-t-2 border-gray-200 pt-4">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-4xl font-bold text-green-600">${pricing.totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-4 text-center">✓ Real-time pricing</p>
    </div>
  );
}
