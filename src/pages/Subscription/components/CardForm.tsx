import React, { useState } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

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

interface CardFormProps {
  onSuccess: (paymentMethodId: string) => void;
  buttonText?: string;
  loading?: boolean;
}

const CardForm: React.FC<CardFormProps> = ({
  onSuccess,
  buttonText = "Submit",
  loading: externalLoading = false
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [internalLoading, setInternalLoading] = useState(false);

  // Combine external and internal loading states
  const loading = externalLoading || internalLoading;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      // Stripe.js has not loaded yet
      return;
    }

    setInternalLoading(true);
    setError(null);

    const cardElement = elements.getElement(CardElement);

    if (!cardElement) {
      setError("Card element not found");
      setInternalLoading(false);
      return;
    }

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: cardElement,
      });

      if (error) {
        setError(error.message || "An error occurred with your card");
      } else if (paymentMethod) {
        onSuccess(paymentMethod.id);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      console.error(err);
    } finally {
      setInternalLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-4">
        <label className="block text-[16px] font-normal text-[#111B31] mb-1">
          Card Details
        </label>
        <div className="border border-gray-300 rounded p-3 focus-within:ring-purple-500 focus-within:border-purple-500">
          <CardElement options={CARD_ELEMENT_OPTIONS} />
        </div>
      </div>

      {error && (
        <div className="text-red-600 mb-4">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="bg-gradient-to-r from-purple-800 to-red-700 text-white font-medium py-2 px-6 rounded hover:opacity-90 transition-opacity"
      >
        {loading ? "Processing..." : buttonText}
      </button>
    </form>
  );
};

export default CardForm;