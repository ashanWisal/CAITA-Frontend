import React, { FormEvent, useState } from "react";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";

interface SignupCardFormProps {
  onSuccess: (paymentMethodId: string) => void;
  buttonText?: string;
  loading?: boolean;
}

const SignupCardForm: React.FC<SignupCardFormProps> = ({
  onSuccess,
  buttonText = "Submit",
  loading = false,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  // Handle card submission
  const handleSubmit = async (event: FormEvent) => {
    // CRITICAL: Always prevent default to avoid page reload
    event.preventDefault();
    event.stopPropagation();

    if (!stripe || !elements) {
      setError("Stripe has not initialized yet. Please try again in a moment.");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      setError("Card element not found");
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
      });

      if (error) {
        console.error("Error creating payment method:", error);
        setError(
          error.message ||
            "An error occurred while processing your card. Please try again."
        );
        return;
      }

      if (paymentMethod) {
        console.log("Payment method created successfully:", paymentMethod.id);
        // Call the success handler with the payment method ID
        onSuccess(paymentMethod.id);
      } else {
        throw new Error("Failed to create payment method");
      }
    } catch (err: any) {
      console.error("Unexpected error during payment processing:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      // Add these to ensure the form doesn't trigger a page reload
      method="post"
      action="javascript:void(0);"
    >
      <div className="bg-gray-50 p-4 rounded-md">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Card Details
        </label>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#424770",
                "::placeholder": {
                  color: "#aab7c4",
                },
              },
              invalid: {
                color: "#9e2146",
              },
            },
          }}
          className="p-3 border border-gray-300 rounded-md focus:ring-purple-500 focus:border-purple-500"
        />
      </div>

      {error && <div className="text-red-600 text-sm mt-2">{error}</div>}

      <button
        type="submit"
        disabled={!stripe || processing || loading}
        className="w-full py-3 px-4 bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white rounded-lg hover:from-[#5F0D9D] hover:to-[#A21212] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50"
        // Add this to ensure the button doesn't submit the form in the traditional way
        onClick={(e) => {
          e.preventDefault();
          if (!processing && !loading && stripe) {
            handleSubmit(e);
          }
        }}
      >
        {processing || loading ? "Processing..." : buttonText}
      </button>
    </form>
  );
};

export default SignupCardForm;
