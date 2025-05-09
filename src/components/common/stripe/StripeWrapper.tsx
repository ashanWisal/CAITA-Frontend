import React, { ReactNode, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Add debug logging to identify if the key is available
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
console.log("Stripe key check:", {
  keyExists: !!stripeKey,
  keyValue: stripeKey ? `${stripeKey.substring(0, 7)}...` : 'not found'
});

// Load Stripe with proper publishable key
const stripePromise = loadStripe(stripeKey);

interface StripeWrapperProps {
  children: ReactNode;
}

const StripeWrapper: React.FC<StripeWrapperProps> = ({ children }) => {
  // Extra validation to help debug
  useEffect(() => {
    if (!stripeKey) {
      console.error(
        "⚠️ Stripe publishable key is missing! Make sure VITE_STRIPE_PUBLISHABLE_KEY is set in your .env file."
      );
    }
  }, []);

  return (
    <Elements stripe={stripePromise}>
      {children}
    </Elements>
  );
};

export default StripeWrapper;