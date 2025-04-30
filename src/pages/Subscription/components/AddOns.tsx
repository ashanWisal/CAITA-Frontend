import React from 'react';

const AddOns = () => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4 b">
      
      
        <h2 className="text-2xl font-bold text-center text-gray-800">Add-Ons</h2>
     
      

      <div className="flex flex-col md:flex-row gap-4 py-6">
       
        <div className="flex-1 p-6 border border-gray-200 rounded-lg">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-indigo-900">$5</h3>
            <p className="text-gray-600 mb-4">per user/monthly</p>
            
            <h4 className="text-xl font-bold text-gray-800 mb-2">Additional Client Accounts</h4>
            <p className="text-gray-600">Expand your client base beyond your plan's limit</p>
          </div>
        </div>
        
       
        <div className="flex-1 p-6 bg-purple-50 border-2 border-purple-500 rounded-lg">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-indigo-900">$60</h3>
            <p className="text-gray-600 mb-4">per user/monthly</p>
            
            <h4 className="text-xl font-bold text-gray-800 mb-2">Additional Practitioner Accounts</h4>
            <p className="text-gray-600">Expand your team! Each additional practitioner unlocks 20 more client accounts for your practice</p>
          </div>
        </div>
      </div>
      
    
      <div className="flex justify-end mt-6">
        <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-md">
          Next
        </button>
      </div>
    </div>
  );
};

export default AddOns;