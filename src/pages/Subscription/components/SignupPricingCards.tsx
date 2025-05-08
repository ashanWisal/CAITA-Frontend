import { ArrowBigRight } from "lucide-react";
import React, { useState } from "react";
import { BillingCycle, PlanType } from "../types/index.types";
import AddOns from "./AddOns";
import BillingCycleSelector from "./BillingCycle";
import PaymentSummary from "./PaymentSummary";
import PlanCard from "./PlanCard";
import SignupCardForm from "./SignupCardForm";
import { useNavigate } from "react-router-dom";
import { ROUTE_LOGIN } from "@routes/Constants";
import { useStripe } from "@stripe/react-stripe-js";
import SubscriptionApi from "@api/subscriptionApi";
import { toast } from "react-toastify";

// Plan feature sets
const essentialsFeatures = [
  { text: "1 Practitioner Account" },
  { text: "Up to 10 client accounts" },
  {
    text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes",
  },
  { text: "Client Access to CAITA's CBT Modality" },
  { text: "Secure messaging with CAITA for client support" },
  { text: "Crisis detection alerts for urgent client needs" },
  { text: "Basic analytics dashboard to track client engagement" },
  { text: "HIPAA-compliant data protection" },
];

const growthFeatures = [
  { text: "1 Practitioner Account" },
  { text: "Up to 25 client accounts" },
  {
    text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes",
  },
  { text: "All features in the Essentials Plan" },
  { text: "Client Access to CAITA's CBT, DBT, & Solution-Focused Modalities" },
  { text: "Advanced analytics with client progress insights" },
  {
    text: "Consult with CAITA for exercises and treatment plan recommendations",
  },
  { text: "Session summary reports for streamlined documentation" },
];

const premierFeatures = [
  { text: "5 Practitioner Account" },
  { text: "Up to 100 client accounts" },
  {
    text: "Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes",
  },
  { text: "All features in the Growth Plan" },
  { text: "Real-time clinician notifications for crisis alerts" },
  { text: "White-labeling options (branding customization)" },
  {
    text: "Consult with CAITA for exercises and treatment plan recommendations",
  },
];

interface SignupPricingCardsProps {
  clinicalId: string | null;
  onSubscriptionCreated: (data: any) => void;
}

const SignupPricingCards: React.FC<SignupPricingCardsProps> = ({
  clinicalId,
  onSubscriptionCreated,
}) => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const subscriptionApi = new SubscriptionApi();
  const [showPaymentSummary, setShowPaymentSummary] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanType>(PlanType.GROWTH);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(
    BillingCycle.MONTHLY
  );
  const [addOns, setAddOns] = useState({
    additionalClientAccounts: 0,
    additionalPractitionerAccounts: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState<string>("");

  const handlePaymentSummaryToggle = () => {
    setShowPaymentSummary((prev) => !prev);
  };

  const handleSelectPlan = (planType: PlanType) => {
    setSelectedPlan(planType);
  };

  const handleBillingCycleChange = (cycle: BillingCycle) => {
    setBillingCycle(cycle);
  };

  const handleAddOnChange = (type: string, value: number) => {
    setAddOns((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const handleGoToLogin = () => {
    navigate(ROUTE_LOGIN);
  };

  const handlePaymentMethodSubmit = async (paymentMethodId: string) => {
    if (!clinicalId) {
      setError("Missing clinical ID. Please restart the signup process.");
      return;
    }

    setProcessingPayment(true);
    setError(null);

    try {
      // Step 1: Create payment method
      setPaymentStep("Creating payment method...");

      // Prepare subscription data
      const subscriptionData = {
        planType: selectedPlan,
        billingCycle,
        paymentMethodId,
        additionalClientAccounts: addOns.additionalClientAccounts,
        additionalPractitionerAccounts: addOns.additionalPractitionerAccounts,
      };

      // Step 2: Create the subscription
      setPaymentStep("Creating subscription...");
      const response = await subscriptionApi.createSubscriptionOnSignup(
        clinicalId,
        subscriptionData
      );

      if (!response.success) {
        throw new Error(response.message || "Failed to create subscription");
      }

      console.log("Subscription creation response:", response);

      // Step 3: Confirm payment if needed
      let paymentConfirmed = false;
      if (response.data.clientSecret && stripe) {
        setPaymentStep("Confirming payment...");
        console.log(
          "Confirming payment with client secret:",
          response.data.clientSecret
        );

        const { error: confirmError } = await stripe.confirmCardPayment(
          response.data.clientSecret
        );

        if (confirmError) {
          console.error("Payment confirmation error:", confirmError);
          throw new Error(
            confirmError.message || "Payment confirmation failed"
          );
        }

        console.log("Payment confirmation successful");
        paymentConfirmed = true;
        setPaymentStep("Payment confirmed successfully!");
      } else {
        console.warn(
          "No client secret or stripe instance available for payment confirmation"
        );
        setPaymentStep("Subscription created!");
      }

      // Step 4: Complete the process
      setPaymentStep("Finalizing subscription...");

      // Small delay to show the success message before proceeding
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Pass all data including payment confirmation status back to parent
      onSubscriptionCreated({
        ...subscriptionData,
        paymentConfirmed,
      });
    } catch (err: any) {
      console.error("Payment processing error:", err);
      setError(err.message || "Payment processing failed. Please try again.");
      setPaymentStep("");
    } finally {
      setProcessingPayment(false);
    }
  };

  // Payment Processing Overlay
  const PaymentProcessingOverlay = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 mb-4 border-t-4 border-b-4 border-purple-700 rounded-full animate-spin"></div>
          <h2 className="text-xl font-bold mb-2">Processing Payment</h2>
          <p className="text-gray-600 mb-4">
            {paymentStep || "Please wait..."}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-purple-700 to-red-600 h-2.5 rounded-full animate-pulse"></div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Please do not close this window or refresh the page.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto md:px-4">
      {/* Payment Processing Overlay */}
      {processingPayment && <PaymentProcessingOverlay />}

      {!showPaymentSummary ? (
        <div>
          <BillingCycleSelector
            selected={billingCycle}
            onChange={handleBillingCycleChange}
          />

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 md:p-6 rounded-[24px]">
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
            additionalPractitionerAccounts={
              addOns.additionalPractitionerAccounts
            }
            onChangeClientAccounts={(value) =>
              handleAddOnChange("additionalClientAccounts", value)
            }
            onChangePractitionerAccounts={(value) =>
              handleAddOnChange("additionalPractitionerAccounts", value)
            }
            isClientSelected={false}
            isPractitionerSelected={false}
            onSelectClient={() => {}}
            onSelectPractitioner={() => {}}
          />

          <div className="flex justify-between items-center mt-8 mb-16">
            {/* "Go for Login" button on the left side */}
            <div>
              <button
                onClick={handleGoToLogin}
                className="text-gray-600 hover:text-gray-800 text-[20px]"
                type="button"
              >
                Go for Login
              </button>
            </div>

            {/* "Next for Payment" button on the right side */}
            <div className="flex items-center">
              <button
                onClick={handlePaymentSummaryToggle}
                className="text-gray-600 hover:text-gray-800 text-[20px]"
                type="button"
              >
                Next for Payment
              </button>
              <div className="ml-2 mt-1">
                <ArrowBigRight />
              </div>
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

            <SignupCardForm
              onSuccess={handlePaymentMethodSubmit}
              buttonText="Complete Subscription"
              loading={processingPayment}
            />

            <button
              onClick={handlePaymentSummaryToggle}
              className="mt-4 text-gray-600 hover:text-gray-800"
              type="button"
              disabled={processingPayment}
            >
              ← Back to Plans
            </button>
          </div>

          <div className="w-full md:w-1/2">
            <PaymentSummary
              planType={selectedPlan}
              billingCycle={billingCycle}
              additionalClientAccounts={addOns.additionalClientAccounts}
              additionalPractitionerAccounts={
                addOns.additionalPractitionerAccounts
              }
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default SignupPricingCards;
