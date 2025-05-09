import SubscriptionApi from '@api/subscriptionApi';
import credit_card from "@assets/Images/credit-card.svg";
import visa from "@assets/Images/visa.svg";
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { CrossIcon } from "@svg";
import React, { useState } from "react";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: '16px',
      color: '#424770',
      '::placeholder': {
        color: '#aab7c4',
      },
    },
    invalid: {
      color: '#9e2146',
    },
  },
};

interface ChangeCardModalProps {
  onClose: () => void;
}

const ChangeCardModal: React.FC<ChangeCardModalProps> = ({ onClose }) => {
  const [cardHolderName, setCardHolderName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const subscriptionApi = new SubscriptionApi();
  
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const cardElement = elements.getElement(CardElement);
      
      if (!cardElement) {
        throw new Error("Card element not found");
      }

      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
        billing_details: {
          name: cardHolderName,
        },
      });

      if (error) {
        setError(error.message || "An error occurred with your card");
      } else if (paymentMethod) {
        // Update payment method through API
        const response = await subscriptionApi.updatePaymentMethod(paymentMethod.id);
        
        if (response.success) {
          setSuccess(true);
          
          // Close modal after a short delay to show success message
          setTimeout(() => {
            onClose();
          }, 1500);
        } else {
          throw new Error(response.message);
        }
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      console.error('Error updating payment method:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4">
        <div className="flex justify-between items-center border-b border-gray-200 p-4">
          <h2 className="text-[14px] font-medium text-gray-800">Change Card</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            <CrossIcon />
          </button>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-medium mb-4">New Card</h3>

          <div className="flex justify-end mb-4 space-x-2">
            <img src={visa} alt="Visa" className="h-6" />
            <img src={credit_card} alt="Mastercard" className="h-6" />
          </div>

          {success ? (
            <div className="bg-green-100 text-green-800 p-4 rounded mb-4">
              Your payment method has been updated successfully!
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="cardHolderName"
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  Card Holder Name
                </label>
                <input
                  type="text"
                  id="cardHolderName"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter Card Holder Name"
                  value={cardHolderName}
                  onChange={(e) => setCardHolderName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  Card Details
                </label>
                <div className="p-2 border border-gray-300 rounded focus-within:ring-purple-500 focus-within:border-purple-500">
                  <CardElement options={CARD_ELEMENT_OPTIONS} />
                </div>
              </div>

              {error && (
                <div className="text-red-600 mb-4">
                  {error}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!stripe || loading}
                  className="bg-gradient-to-r from-purple-800 to-red-700 text-white font-medium py-2 px-6 rounded hover:opacity-90 transition-opacity"
                >
                  {loading ? "Processing..." : "Change Card"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChangeCardModal;