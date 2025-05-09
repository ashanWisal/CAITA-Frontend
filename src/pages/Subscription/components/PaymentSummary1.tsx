import React, { useState } from 'react';

const PaymentSummary1 = () => {
  const [quantity, setQuantity] = useState(1);
  
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  
  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };
  
  return (
    <div className="w-full max-w-lg mx-auto bg-gray-50 p-4 space-y-4">
      {/* Credit Card Section */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white border border-gray-400 rounded-full"></div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex">
                <div className="h-8 w-8 bg-red-500 rounded-full opacity-75 relative right-1"></div>
                <div className="h-8 w-8 bg-yellow-500 rounded-full relative left-1"></div>
              </div>
              <div>
                <p className="font-medium text-gray-800">Master Card</p>
                <p className="text-gray-600 text-sm">•••• •••• •••• 4002</p>
              </div>
            </div>
          </div>
          
          <button className="bg-red-50 text-red-600 px-4 py-2 rounded-md text-sm">
            Change Card
          </button>
        </div>
        <p className="text-gray-500 text-sm mt-1 ml-9">Expiry on 20/2024</p>
      </div>
      
      {/* Plan Section */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-gray-600 text-sm">Plan</p>
            <p className="text-purple-700 font-medium text-lg">Growth</p>
          </div>
          <p className="text-xl font-bold">$99.00</p>
        </div>
      </div>
      
      {/* Add-Ons Section */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex justify-between items-center mb-2">
          <p className="font-medium">Ad-Ons</p>
          <p className="text-xl font-bold">$60.00</p>
        </div>
        
        <p className="text-gray-600 text-sm mb-3">
          Each additional practitioner unlocks 20 more client accounts for your practice
        </p>
        
        <div className="flex items-center justify-end">
          <button 
            onClick={decreaseQuantity}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md text-xl font-medium"
          >
            −
          </button>
          <div className="w-10 h-8 flex items-center justify-center border-t border-b border-gray-300">
            {quantity}
          </div>
          <button 
            onClick={increaseQuantity}
            className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md text-xl font-medium"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary1;