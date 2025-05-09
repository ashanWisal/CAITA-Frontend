import React from 'react';
import { BillingCycle, PlanType } from '../types/index.types';

interface PaymentSummaryProps {
  planType: PlanType;
  billingCycle: BillingCycle;
  additionalClientAccounts: number;
  additionalPractitionerAccounts: number;
  loading?: boolean;
  onPayment?: () => void;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  planType,
  billingCycle,
  additionalClientAccounts,
  additionalPractitionerAccounts,
  loading = false,
  onPayment
}) => {
  // Calculate plan base price
  const getPlanBasePrice = (): number => {
    const monthly = {
      [PlanType.ESSENTIALS]: 59,
      [PlanType.GROWTH]: 109,
      [PlanType.PREMIER]: 490
    };
    
    const price = monthly[planType] || 0;
    
    return billingCycle === BillingCycle.ANNUAL ? price * 11 : price;
  };

  // Get add-ons price
  const getAddOnsPrice = (): number => {
    const clientPrice = additionalClientAccounts * 5;
    const practitionerPrice = additionalPractitionerAccounts * 60;
    
    return clientPrice + practitionerPrice;
  };

  // Get total price
  const getTotalPrice = (): number => {
    return getPlanBasePrice() + getAddOnsPrice();
  };

  // Get plan name
  const getPlanName = (): string => {
    switch (planType) {
      case PlanType.ESSENTIALS:
        return 'Essentials';
      case PlanType.GROWTH:
        return 'Growth';
      case PlanType.PREMIER:
        return 'Premier';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-purple-800">CAITA</h1>
      </div>
      
      {/* Invoice Title */}
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-medium text-gray-800">Payment Summary</h2>
      </div>
      
      {/* Divider */}
      <hr className="border-gray-200 mb-4" />
      
      {/* Invoice Details */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between">
          <p className="text-gray-700">Plan Type</p>
          <p className="text-gray-800 font-medium">{getPlanName()}</p>
        </div>
        
        <div className="flex justify-between">
          <p className="text-gray-700">Billing Cycle</p>
          <p className="text-gray-800 font-medium">
            {billingCycle === BillingCycle.MONTHLY ? 'Monthly' : 'Annual'}
          </p>
        </div>
        
        <div className="flex justify-between">
          <p className="text-gray-700">Plan Cost</p>
          <p className="text-gray-800 font-medium">${getPlanBasePrice().toFixed(2)}</p>
        </div>
        
        {additionalClientAccounts > 0 && (
          <div className="flex justify-between">
            <p className="text-gray-700">Additional Client Accounts ({additionalClientAccounts})</p>
            <p className="text-gray-800 font-medium">${(additionalClientAccounts * 5).toFixed(2)}</p>
          </div>
        )}
        
        {additionalPractitionerAccounts > 0 && (
          <div className="flex justify-between">
            <p className="text-gray-700">Additional Practitioner Accounts ({additionalPractitionerAccounts})</p>
            <p className="text-gray-800 font-medium">${(additionalPractitionerAccounts * 60).toFixed(2)}</p>
          </div>
        )}
      </div>
      
      {/* Divider */}
      <hr className="border-gray-200 mb-4" />
      
      {/* Total */}
      <div className="flex justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-800">Total</h3>
        <p className="text-xl font-bold text-gray-800">${getTotalPrice().toFixed(2)}</p>
      </div>
      
      {/* Payment Button */}
      {onPayment && (
        <button 
          onClick={onPayment}
          disabled={loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-purple-700 to-red-600 text-white font-medium rounded-md hover:opacity-90 transition-opacity disabled:opacity-70"
        >
          {loading ? 'Processing...' : 'Make Payment'}
        </button>
      )}
    </div>
  );
};

export default PaymentSummary;