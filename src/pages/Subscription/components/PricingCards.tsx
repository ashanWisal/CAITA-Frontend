import SubscriptionApi from '@api/subscriptionApi';
import { useStripe } from '@stripe/react-stripe-js';
import React, { useEffect, useState } from "react";
import { BillingCycle as BillingCycleSelector, PlanType } from "../types/index.types";
import AddOns from "./AddOns";
import BillingCycle from "./BillingCycle";
import CardForm from "./CardForm";
import PaymentSummary from './PaymentSummary';
import PlanCard from "./PlanCard";
import { ArrowBigRight, ArrowRight } from 'lucide-react';

// Plan feature sets
const essentialsFeatures = [
  { text: "1 Practitioner Account" },
  { text: "Up to 10 client accounts" },
  { text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes" },
  { text: "Client Access to CAITA's CBT Modality" },
  { text: "Secure messaging with CAITA for client support" },
  { text: "Crisis detection alerts for urgent client needs" },
  { text: "Basic analytics dashboard to track client engagement" },
  { text: "HIPAA-compliant data protection" }
];

const growthFeatures = [
  { text: "1 Practitioner Account" },
  { text: "Up to 25 client accounts" },
  { text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes" },
  { text: "All features in the Essentials Plan" },
  { text: "Client Access to CAITA's CBT, DBT, & Solution-Focused Modalities" },
  { text: "Advanced analytics with client progress insights" },
  { text: "Consult with CAITA for exercises and treatment plan recommendations" },
  { text: "Session summary reports for streamlined documentation" }
];

const premierFeatures = [
  { text: "5 Practitioner Account" },
  { text: "Up to 100 client accounts" },
  { text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes" },
  { text: "All features in the Growth Plan" },
  { text: "Real-time clinician notifications for crisis alerts" },
  { text: "White-labeling options (branding customization)" },
  { text: "Consult with CAITA for exercises and treatment plan recommendations" }
];

const PricingCards: React.FC = () => {
  const [showPaymentSummary, setShowPaymentSummary] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(PlanType.GROWTH);
  const [billingCycle, setBillingCycle] = useState<BillingCycleSelector>(BillingCycleSelector.MONTHLY);
  const [addOns, setAddOns] = useState({
    additionalClientAccounts: 0,
    additionalPractitionerAccounts: 0
  });
  const [currentSubscription, setCurrentSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);

  const subscriptionApi = new SubscriptionApi();
  const stripe = useStripe();

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await subscriptionApi.getSubscription();
        if (response.success && response.data) {
          setCurrentSubscription(response.data);
          setSelectedPlan(response.data.planType);
          setBillingCycle(response.data.billingCycle);
          setAddOns({
            additionalClientAccounts: response.data.additionalClientAccounts || 0,
            additionalPractitionerAccounts: response.data.additionalPractitionerAccounts || 0
          });
        }
      } catch (err: any) {
        console.log("No active subscription found or error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const handlePaymentSummaryToggle = () => {
    setShowPaymentSummary((prev) => !prev);
  };

  const handleSelectPlan = (planType: PlanType) => {
    setSelectedPlan(planType);
  };

  const handleBillingCycleChange = (cycle: BillingCycleSelector) => {
    setBillingCycle(cycle);
  };

  const handleAddOnChange = (type: string, value: number) => {
    setAddOns(prev => ({
      ...prev,
      [type]: value
    }));
  };

  const handlePaymentMethodSubmit = async (paymentMethodId: string) => {
    setProcessingPayment(true);
    setError(null);

    try {
      if (currentSubscription) {
        const response = await subscriptionApi.updateSubscription({
          planType: selectedPlan,
          billingCycle,
          additionalClientAccounts: addOns.additionalClientAccounts,
          additionalPractitionerAccounts: addOns.additionalPractitionerAccounts
        });

        if (!response.success) {
          throw new Error(response.message);
        }
      } else {
        const response = await subscriptionApi.createSubscription({
          planType: selectedPlan,
          billingCycle,
          paymentMethodId,
          additionalClientAccounts: addOns.additionalClientAccounts,
          additionalPractitionerAccounts: addOns.additionalPractitionerAccounts
        });

        if (!response.success) {
          throw new Error(response.message);
        }

        if (response.data.clientSecret && stripe) {
          const { error } = await stripe.confirmCardPayment(response.data.clientSecret);
          if (error) {
            throw new Error(error.message || "Payment confirmation failed");
          }
        }
      }

      setSuccess(true);
    } catch (err: any) {
      console.error("Payment failed:", err);
      setError(err.message || "Payment processing failed. Please try again.");
    } finally {
      setProcessingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="bg-green-100 text-green-800 p-6 rounded-lg mb-6 max-w-md mx-auto">
          <h2 className="text-xl font-bold mb-2">Thank you for your subscription!</h2>
          <p className="mb-4">Your subscription has been successfully processed.</p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-md mt-4"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto md:px-4">
      {!showPaymentSummary ? (
        <div>
          <BillingCycle selected={billingCycle} onChange={handleBillingCycleChange} />

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 md:p-6 rounded-[24px]" >
            <PlanCard
              planType={PlanType.ESSENTIALS}
              billingCycle={billingCycle}
              isSelected={selectedPlan === PlanType.ESSENTIALS}
              name="Essentials Plan"
              description="For solo practitioners and small practices"
              features={essentialsFeatures}
              onSelect={handleSelectPlan}
            />

            <PlanCard
              planType={PlanType.GROWTH}
              billingCycle={billingCycle}
              isSelected={selectedPlan === PlanType.GROWTH}
              isPopular={true}
              name="Growth Plan"
              description="For mid-sized practices"
              features={growthFeatures}
              onSelect={handleSelectPlan}
            />

            <PlanCard
              planType={PlanType.PREMIER}
              billingCycle={billingCycle}
              isSelected={selectedPlan === PlanType.PREMIER}
              name="Premier Plan"
              description="For high-volume clinics and group practices"
              features={premierFeatures}
              onSelect={handleSelectPlan}
            />
          </div>

          <AddOns
            additionalClientAccounts={addOns.additionalClientAccounts}
            additionalPractitionerAccounts={addOns.additionalPractitionerAccounts}
            onChangeClientAccounts={(value) => handleAddOnChange('additionalClientAccounts', value)}
            onChangePractitionerAccounts={(value) => handleAddOnChange('additionalPractitionerAccounts', value)} isClientSelected={false} isPractitionerSelected={false} onSelectClient={function (): void {
              throw new Error('Function not implemented.');
            }} onSelectPractitioner={function (): void {
              throw new Error('Function not implemented.');
            }}
          />

          <div className="flex justify-end mt-8 mb-16" >
            <div>
            <button
              onClick={handlePaymentSummaryToggle}
              className="mt-4 text-gray-600 hover:text-gray-800 text-[20px]"
            >
              Next for Payment 
            </button>
            </div>
            <div className='mt-5'>
            <ArrowBigRight/>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row justify-center items-start gap-10 py-6">
          <div className="w-full md:w-1/2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-6">Payment Information</h2>

            {error && (
              <div className="bg-red-100 text-red-700 p-4 rounded-md mb-4">
                {error}
              </div>
            )}

            <CardForm
              onSuccess={handlePaymentMethodSubmit}
              buttonText={currentSubscription ? "Update Subscription" : "Complete Subscription"}
              loading={processingPayment}
            />

            <button
              onClick={handlePaymentSummaryToggle}
              className="mt-4 text-gray-600 hover:text-gray-800"
            >
              ← Back to Plans
            </button>
          </div>


          <div className="w-full md:w-1/2">
            <PaymentSummary
              planType={selectedPlan}
              billingCycle={billingCycle}
              additionalClientAccounts={addOns.additionalClientAccounts}
              additionalPractitionerAccounts={addOns.additionalPractitionerAccounts}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PricingCards;
