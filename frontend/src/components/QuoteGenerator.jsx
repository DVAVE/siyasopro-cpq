import { jsPDF } from 'jspdf';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createQuote } from '../services/api';

export default function QuoteGenerator({ product, selectedOptions, totalPrice, pricing, quantity = 1 }) {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState(null);

  // Generate unique quote number
  const generateQuoteNumber = () => {
    const timestamp = Date.now();
    return `SQP-${timestamp}`;
  };

  const handleSaveQuote = async () => {
    if (!product || !totalPrice) {
      setSaveError('Product and pricing information required');
      return;
    }

    try {
      setSaving(true);
      setSaveError(null);

      const quoteData = {
        productId: product._id || product.name, // Handle both ObjectId and name
        selectedOptions,
        totalPrice,
        quantity,
      };

      await createQuote(quoteData);
      setSaveSuccess(true);

      // Auto-hide success message after 3 seconds
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Failed to save quote:', error);
      setSaveError('Failed to save quote. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleGeneratePDF = () => {
    if (!product || !totalPrice) {
      alert('Product and pricing information required');
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // Set up document
    doc.setProperties({
      title: `Quote ${generateQuoteNumber()}`,
      subject: 'Product Quote',
      author: 'SiyasoPro',
    });

    // Add border
    doc.setDrawColor(59, 130, 246); // Blue border
    doc.setLineWidth(0.5);
    doc.rect(margin - 5, margin - 5, pageWidth - 2 * (margin - 5), pageHeight - 2 * (margin - 5));

    // Logo placeholder (simple text logo)
    doc.setFontSize(28);
    doc.setTextColor(59, 130, 246);
    doc.text('SiyasoPro', pageWidth / 2, yPosition + 10, { align: 'center' });

    yPosition += 20;

    // Tagline
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text('Configure • Price • Quote', pageWidth / 2, yPosition, { align: 'center' });

    yPosition += 20;

    // Quote header
    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text('PROFESSIONAL QUOTE', pageWidth / 2, yPosition, { align: 'center' });

    yPosition += 15;

    // Quote number and date
    const quoteNumber = generateQuoteNumber();
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Quote #: ${quoteNumber}`, margin, yPosition);
    doc.text(`Date: ${currentDate}`, pageWidth - margin, yPosition, { align: 'right' });

    yPosition += 20;

    // Product section
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Product Details', margin, yPosition);
    yPosition += 10;

    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text(`Product: ${product.name}`, margin, yPosition);
    yPosition += 8;

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Category: ${product.category}`, margin, yPosition);
    yPosition += 8;

    doc.text(`Base Price: $${product.basePrice.toFixed(2)}`, margin, yPosition);
    yPosition += 8;

    doc.text(`Quantity: ${quantity}`, margin, yPosition);
    yPosition += 15;

    // Options table
    if (selectedOptions && Object.keys(selectedOptions).length > 0) {
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text('Selected Options', margin, yPosition);
      yPosition += 10;

      // Table header
      doc.setFontSize(10);
      doc.setTextColor(0);
      doc.setFillColor(240, 240, 240);
      doc.rect(margin, yPosition - 5, pageWidth - 2 * margin, 8, 'F');

      doc.text('Option', margin + 5, yPosition);
      doc.text('Selection', pageWidth / 2, yPosition);
      doc.text('Price Impact', pageWidth - margin - 5, yPosition, { align: 'right' });

      yPosition += 8;

      // Table rows
      doc.setFontSize(9);
      doc.setTextColor(0);

      Object.entries(selectedOptions).forEach(([optionName, value], index) => {
        // Alternate row colors
        if (index % 2 === 0) {
          doc.setFillColor(250, 250, 250);
          doc.rect(margin, yPosition - 4, pageWidth - 2 * margin, 6, 'F');
        }

        // Find price modifier
        let modifier = 0;
        if (product.options) {
          const optionGroup = product.options.find(opt => opt.optionName === optionName);
          if (optionGroup) {
            const choice = optionGroup.choices.find(c => c.value === value);
            if (choice) {
              modifier = choice.priceModifier;
            }
          }
        }

        doc.text(optionName, margin + 5, yPosition);
        doc.text(value, pageWidth / 2, yPosition);
        doc.text(
          modifier === 0 ? 'Included' : `${modifier > 0 ? '+' : ''}$${modifier.toFixed(2)}`,
          pageWidth - margin - 5,
          yPosition,
          { align: 'right' }
        );

        yPosition += 6;
      });

      yPosition += 10;
    }

    // Pricing summary
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Pricing Summary', margin, yPosition);
    yPosition += 10;

    // Draw a line
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Unit price
    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Unit Price: $${(totalPrice / quantity).toFixed(2)}`, margin, yPosition);
    yPosition += 8;

    doc.text(`Quantity: ${quantity}`, margin, yPosition);
    yPosition += 8;

    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 10;

    // Total price (prominent)
    doc.setFontSize(18);
    doc.setTextColor(34, 197, 94); // Green
    doc.text(`Total Price: $${totalPrice.toFixed(2)}`, pageWidth - margin, yPosition, { align: 'right' });

    yPosition += 20;

    // Terms and conditions
    doc.setFontSize(8);
    doc.setTextColor(100);
    const terms = [
      'This quote is valid for 30 days from the date of issue.',
      'Prices are subject to change based on material availability.',
      'Payment terms: 50% deposit required to begin work.',
      'Delivery time: 2-4 weeks depending on customization complexity.'
    ];

    doc.text('Terms & Conditions:', margin, yPosition);
    yPosition += 5;

    terms.forEach(term => {
      doc.text(`• ${term}`, margin + 5, yPosition);
      yPosition += 4;
    });

    yPosition += 10;

    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text('Thank you for choosing SiyasoPro!', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 5;
    doc.text('www.siyasopro.com | info@siyasopro.com | +263 123 456 789', pageWidth / 2, yPosition, { align: 'center' });

    // Save the PDF
    doc.save(`SiyasoPro-Quote-${quoteNumber}.pdf`);
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Generate & Save Quote</h2>

      <div className="space-y-4">
        {product && (
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2">Quote Summary</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Product:</strong> {product.name}</p>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Quantity:</strong> {quantity}</p>
              {selectedOptions && Object.keys(selectedOptions).length > 0 && (
                <p><strong>Options Selected:</strong> {Object.keys(selectedOptions).length}</p>
              )}
              <p><strong>Total Price:</strong> <span className="text-green-600 font-bold">${totalPrice?.toFixed(2)}</span></p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {saveSuccess && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <span className="text-green-600">✅</span>
              <span className="text-green-800 font-medium">Quote saved successfully!</span>
            </div>
            <button
              onClick={() => navigate('/quotes')}
              className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              View saved quotes →
            </button>
          </div>
        )}

        {/* Error Message */}
        {saveError && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <span className="text-red-600">❌</span>
              <span className="text-red-800">{saveError}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleSaveQuote}
            disabled={!product || !totalPrice || saving}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {saving ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
            ) : (
              <span>💾</span>
            )}
            <span>{saving ? 'Saving...' : 'Save Quote'}</span>
          </button>

          <button
            onClick={handleGeneratePDF}
            disabled={!product || !totalPrice}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <span>📄</span>
            <span>Generate PDF</span>
          </button>
        </div>

        {(!product || !totalPrice) && (
          <p className="text-sm text-gray-500 text-center">
            Please select a product and options to generate a quote
          </p>
        )}
      </div>
    </div>
  );
}
