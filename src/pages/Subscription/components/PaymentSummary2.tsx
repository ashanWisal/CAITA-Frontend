import React from 'react';

const PaymentSummary2 = () => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-purple-800">CAITA</h1>
      </div>
      
      {/* Invoice Title and Number */}
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-medium text-gray-800">Invoice</h2>
        <p className="text-gray-800 font-medium">#12345</p>
      </div>
      
      {/* Divider */}
      <hr className="border-gray-200 mb-4" />
      
      {/* Invoice Details */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <p className="text-gray-700">Plan Type</p>
          <p className="text-gray-800 font-medium">Growth</p>
        </div>
        
        <div className="flex justify-between">
          <p className="text-gray-700">Plan Cost</p>
          <p className="text-gray-800 font-medium">$99.00</p>
        </div>
        
        <div className="flex justify-between">
          <p className="text-gray-700">Ad Ons x2</p>
          <p className="text-gray-800 font-medium">$120.00</p>
        </div>
        
        <div className="flex justify-between">
          <p className="text-gray-700">Subtotal</p>
          <p className="text-gray-800 font-medium">$99.00</p>
        </div>
      </div>
      
      {/* Divider */}
      <hr className="border-gray-200 mb-4" />
      
      {/* Total */}
      <div className="flex justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Total</h3>
        <p className="text-xl font-bold text-gray-800">$219.00</p>
      </div>
      
      {/* Payment Button */}
      <button 
        className="w-full py-3 px-4 bg-gradient-to-r from-purple-700 to-red-600 text-white font-medium rounded-md hover:opacity-90 transition-opacity"
      >
        Make Payment
      </button>
    </div>
  );
};

export default PaymentSummary2;