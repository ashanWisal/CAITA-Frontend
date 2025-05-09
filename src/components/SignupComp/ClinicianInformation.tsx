import { Button } from "@components/common";
import { Image } from "@components/common/Image";
import React, { useState } from "react";

import ClinicalApi from "@api/clinicalApi";
import SubscriptionApi from "@api/subscriptionApi";
import signup_bg from "@assets/Images/signup_bg.jpg";
import verification_icon from "@assets/Images/verification_icon.svg";
import white_logo from "@assets/Images/white_logo.svg";
import StripeWrapper from "@components/common/stripe/StripeWrapper";
import StepZero from "@components/SignupComp/StepZero";
import { ClinicianInformationDto } from "@dto/ClinicianInformation.dto";
import SignupPricingCards from "@pages/Subscription/components/SignupPricingCards";
import {
  BillingCycle,
  CreateSubscriptionDto,
  PlanType,
} from "@pages/Subscription/types/index.types";
import { updateLoader } from "@redux/slices/loaderSlice";
import { ROUTE_HOME } from "@routes/Constants";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import StepTwo from "./StepTwo";

const steps = [
  "Clinician Information",
  "License Verification",
  "Billing & Subscription",
  "Verification Process",
];

const ClinicianInformation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set<number>());
  const [clinicalId, setClinicalId] = useState<string | null>(null);
  const [processingRequest, setProcessingRequest] = useState(false);
  const dispatch = useDispatch();
  const clinicalApi = new ClinicalApi();
  const subscriptionApi = new SubscriptionApi();

  // Create a clinical record
  const createClinical = async (values: ClinicianInformationDto) => {
    try {
      dispatch(updateLoader(true));
      const res = await clinicalApi.CreateClinical(values);
      dispatch(updateLoader(false));
      return res;
    } catch (error) {
      dispatch(updateLoader(false));
      throw error;
    }
  };

  // Mutation for creating the clinical record
  const { mutateAsync: createClinicalMutation } = useMutation({
    mutationFn: createClinical,
    onSuccess: (res) => {
      toast.success("Clinical profile created successfully!");
      const id = res?.data?.data?.user?._id;
      if (id) {
        setClinicalId(id);
        console.log("Clinical ID set:", id);
        setCompletedSteps((prev) => new Set(prev).add(0).add(1)); 

        // Move to subscription step after creating clinical record
        setCurrentStep(2);
      } else {
        console.error("Could not retrieve clinical ID from response", res);
        toast.error("Error retrieving clinical ID. Please try again.");
      }
    },
    onError: (error) => {
      console.error("Error creating clinical record:", error);
      toast.error(
        "An error occurred while creating your account. Please try again."
      );
      dispatch(updateLoader(false));
    },
  });

  // Formik setup
  const form = useFormik({
    initialValues: new ClinicianInformationDto(),
    validationSchema: ClinicianInformationDto.yupSchema(currentStep),
    onSubmit: async (values) => {
      // We'll handle the actual submission in handleButtonClick
      console.log("Form values ready for submission", values);
    },
  });

  // Handle subscription creation
  const createSubscription = async (subscriptionData: {
    planType: PlanType;
    billingCycle: BillingCycle;
    paymentMethodId: string;
    additionalClientAccounts: number;
    additionalPractitionerAccounts: number;
  }) => {
    try {
      setProcessingRequest(true);
      dispatch(updateLoader(true));

      if (!clinicalId) {
        throw new Error("Clinical ID is not available");
      }

      console.log(
        "Creating subscription for clinical ID:",
        clinicalId,
        "with values:",
        subscriptionData
      );

      const subscriptionPayload: CreateSubscriptionDto = {
        ...subscriptionData,
        clinicalId, // Include the clinical ID in the payload
      };

      // Call API to create subscription
      const res = await subscriptionApi.createSubscriptionOnSignup(
        clinicalId,
        subscriptionPayload
      );
      console.log("Subscription creation response:", res);

      if (!res.success) {
        throw new Error(res.message || "Failed to create subscription");
      }

      return res;
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      toast.error(
        error.message ||
          "Failed to process your subscription. Please try again."
      );
      throw error;
    } finally {
      dispatch(updateLoader(false));
      setProcessingRequest(false);
    }
  };

  // Proceed to next step
  const handleButtonClick = async () => {
    try {
      if (processingRequest) {
        return; // Prevent multiple clicks while processing
      }

      setProcessingRequest(true);
      console.log("Button clicked. Current step:", currentStep);

      if (currentStep === 0) {
        // Validate form fields for clinician information
        const fields = [
          "prefix",
          "full_name",
          "practice_name",
          "email",
          "phone_number",
          "practice_street_address",
          "city",
          "zip_code",
          "password",
          "confirmPassword",
        ];

        fields.forEach((field) => form.setFieldTouched(field, true));
        const errors = await form.validateForm();
        const hasErrors = fields.some(
          (field) => errors[field as keyof ClinicianInformationDto]
        );

        if (!hasErrors) {
          // Just move to next step, don't create clinical record yet
          setCurrentStep(1);
        } else {
          console.log("Form validation errors:", errors);
          toast.error("Please fill in all required fields correctly.");
        }
      } else if (currentStep === 1) {
        // Handle license verification AND create clinical record
        const fields = [
          "license_number",
          "supervisor_name",
          "supervisors_email_address",
        ];

        fields.forEach((field) => form.setFieldTouched(field, true));
        const errors = await form.validateForm();

        if (!errors.license_number) {
          try {
            // Now create the clinical record with all the form data
            await createClinicalMutation(form.values);
            // The onSuccess handler will move to step 2 if successful
          } catch (error) {
            console.error("Error creating clinical:", error);
            toast.error("Failed to create your account. Please try again.");
          }
        } else {
          console.log("License validation errors:", errors);
          toast.error("Please provide a valid license number.");
        }
      }
      // For step 2, we don't need to handle anything here as the SignupPricingCards component
      // will handle the subscription creation through handleSubscriptionSelected callback
    } catch (error) {
      console.error("Error in step transition:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setProcessingRequest(false);
    }
  };

  // Handle the subscription selection from the pricing cards component
  const handleSubscriptionSelected = async (subscriptionData: {
    planType: PlanType;
    billingCycle: BillingCycle;
    paymentMethodId: string;
    additionalClientAccounts: number;
    additionalPractitionerAccounts: number;
    paymentConfirmed: boolean; // New field to indicate if payment was confirmed
  }) => {
    if (!clinicalId) {
      toast.error(
        "Account information is missing. Please restart the signup process."
      );
      return;
    }

    try {
      setProcessingRequest(true);
      dispatch(updateLoader(true));

      // Call the createSubscription function with the selected plan data
      const response = await createSubscription(subscriptionData);

      if (subscriptionData.paymentConfirmed) {
        // If payment was already confirmed in the child component
        console.log("Payment was confirmed in SignupPricingCards");
        setCurrentStep(3);
        toast.success(
          "Subscription created and payment confirmed successfully!"
        );
      } else {
        console.warn("Payment was not confirmed in child component");
        // Still move to next step but log the issue
        setCurrentStep(3);
        toast.success("Subscription created successfully!");
      }
    } catch (error: any) {
      console.error("Subscription creation failed:", error);
      toast.error(
        error.message ||
          "Failed to process your subscription payment. Please try again."
      );
    } finally {
      dispatch(updateLoader(false));
      setProcessingRequest(false);
    }
  };

  return (
    <div className="relative w-full">
      <div className="relative w-full h-[231px] flex justify-center items-center">
        <Image
          src={signup_bg}
          alt="Background"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute top-6 left-6">
          <a href={ROUTE_HOME}>
            <Image
              src={white_logo}
              alt="white_logo"
              className="w-24 h-auto ml-20 mt-20"
            />
            <p className="text-center text-[#ffff] ml-18 font-normal">
              by thinkaita llc
            </p>
          </a>
        </div>
      </div>

      <div className="relative bg-white md:ml-24 md:mr-24 rounded-3xl pt-9 pb-16 top-[-50px] shadow-lg">
        <div className="flex flex-wrap justify-center sm:justify-between mb-4 sm:mb-6 px-4 sm:px-8 md:px-16 lg:px-24">
          {steps.map((step, index) => (
           <div
           key={index}
           className={`flex gap-2 sm:gap-3 items-center mb-2 sm:mb-0 mx-2 sm:mx-0 ${index <= currentStep && !completedSteps.has(index) && clinicalId === null ? "cursor-pointer" : "cursor-not-allowed"}`}
           onClick={() => {
             if (index < currentStep && !completedSteps.has(index) && clinicalId === null) {
               setCurrentStep(index);
             }
           }}
         >
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm ${
                  index === currentStep
                    ? "bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {index + 1}
              </div>
              <p
                className={`text-xs sm:text-sm ${
                  index === currentStep
                    ? "text-black font-semibold"
                    : "text-gray-500"
                }`}
              >
                {step}
              </p>
            </div>
          ))}
        </div>

        <form
          className="max-w-8xl mx-[6%]"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <p className="font-semibold text-[20px] md:text-[40px] bg-gradient-to-r from-[#6A0DAD] via-[#8A1B5F] to-[#B22222] bg-clip-text text-transparent">
            {steps[currentStep]}
          </p>

          {currentStep === 0 && <StepZero form={form} />}

          {currentStep === 1 && <StepTwo form={form} />}

          {currentStep === 2 && (
            <StripeWrapper>
              <SignupPricingCards
                clinicalId={clinicalId}
                onSubscriptionCreated={handleSubscriptionSelected}
              />
            </StripeWrapper>
          )}

          {currentStep === 3 && (
            <div className="w-full flex flex-col gap-3 sm:gap-4 md:gap-5 px-4 sm:px-6 md:px-8">
              <div className="flex justify-center">
                <Image
                  src={verification_icon}
                  alt="verification_icon"
                  className="w-[80px] sm:w-[100px] md:w-[120px]"
                />
              </div>
              <p className="text-center font-bold text-lg sm:text-3xl md:text-4xl lg:text-[40px] text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222]">
                Verification in Progress
              </p>
              <p className="text-center text-sm sm:text-base md:text-lg lg:text-[18px] font-normal text-[#111827] px-4 sm:px-12 md:px-24 lg:px-48 xl:px-76">
                Your verification process is currently underway. Our system is
                reviewing your details to ensure a secure and seamless
                experience with CAITA.
              </p>
            </div>
          )}

          <div className="mt-6 flex md:justify-end">
            {currentStep < steps.length - 1 && currentStep !== 2 ? (
              <Button
                className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-[150px] rounded-lg text-white p-4 cursor-pointer"
                onClick={handleButtonClick}
                type="button"
                disabled={processingRequest}
              >
                {processingRequest ? "Processing..." : "Next"}
              </Button>
            ) : null}
          </div>

          {currentStep === 0 && (
            <div className="flex justify-center mt-4">
              <p className="font-normal text-[16px]">
                Already have an account?{" "}
                <a
                  href="/Login"
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer"
                >
                  Log In
                </a>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ClinicianInformation;
