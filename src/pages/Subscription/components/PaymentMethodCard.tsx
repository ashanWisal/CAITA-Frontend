import SubscriptionApi from '@api/subscriptionApi';
import React, { useEffect, useState } from "react";
import { PaymentMethodDto } from "../types/index.types";

interface PaymentMethodCardProps {
  onChangeCard: () => void;
}

const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({ onChangeCard }) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodDto | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [hasSubscription, setHasSubscription] = useState<boolean>(false);
  const subscriptionApi = new SubscriptionApi();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // First check if user has a subscription
        const subResponse = await subscriptionApi.getSubscription();
        const hasActiveSubscription = subResponse.success && subResponse.data;
        setHasSubscription(!!hasActiveSubscription);

        // Only try to get payment methods if there's a subscription
        if (hasActiveSubscription) {
          const response = await subscriptionApi.getPaymentMethods();
          if (response.success && response.data && response.data.length > 0) {
            // Get the default payment method
            const defaultMethod = response.data.find((method: PaymentMethodDto) => method.isDefault) || response.data[0];
            setPaymentMethod(defaultMethod);
          }
        }
      } catch (err: any) {
        setError("Could not load payment information");
        console.error("Error fetching payment data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (!hasSubscription) {
    return (
      <div className="w-full">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Payment Method
        </h2>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex flex-col items-center py-4">
            <p className="text-gray-600 mb-4">No payment method available</p>
            <p className="text-gray-500 mb-4">Subscribe to a plan first to add a payment method</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <h2 className="text-lg font-bold text-gray-800 mb-4">
        Payment Method
      </h2>

      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
          </div>
        ) : error ? (
          <div className="text-red-600 py-2">
            {error}
          </div>
        ) : paymentMethod ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center">
                <div className="flex h-8 w-12">
                  <div className="relative h-8 w-12">
                    {paymentMethod.brand === 'visa' ? (
                      <div className="absolute bg-blue-500 rounded-md h-5 w-8 top-1.5"></div>
                    ) : paymentMethod.brand === 'mastercard' ? (
                      <>
                        <div className="absolute bg-red-500 rounded-full h-5 w-5 top-1.5 left-1.5"></div>
                        <div className="absolute bg-yellow-400 rounded-full h-5 w-5 top-1.5 left-5 opacity-80"></div>
                      </>
                    ) : (
                      <div className="absolute bg-gray-400 rounded-md h-5 w-8 top-1.5"></div>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-800">
                  {paymentMethod.brand.charAt(0).toUpperCase() + paymentMethod.brand.slice(1)}
                </p>
                <p className="text-xs text-gray-500">•••• •••• •••• {paymentMethod.last4}</p>
                <p className="text-xs text-gray-500">
                  Expires {paymentMethod.expiryMonth}/{paymentMethod.expiryYear}
                </p>
              </div>
            </div>

            <button
              onClick={onChangeCard}
              className="bg-purple-100 hover:bg-purple-200 text-purple-800 px-4 py-2 rounded-md text-sm transition-colors"
            >
              Change Card
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center py-4">
            <p className="text-gray-600 mb-4">No payment method on file</p>
            <button
              onClick={onChangeCard}
              className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-md text-sm"
            >
              Add Payment Method
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentMethodCard;