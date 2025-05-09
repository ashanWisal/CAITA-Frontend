import React from "react";
import { BillingCycle, PlanType } from "../types/index.types";

interface PlanFeature {
  text: string;
}

interface PlanCardProps {
  planType: PlanType;
  billingCycle: BillingCycle;
  isSelected: boolean;
  isPopular?: boolean;
  name: string;
  description: string;
  features: PlanFeature[];
  onSelect: (planType: PlanType) => void;
}

const PlanCard: React.FC<PlanCardProps> = ({
  planType,
  billingCycle,
  isSelected,
  isPopular = false,
  name,
  description,
  features,
  onSelect,
}) => {
  // Get price based on plan type and billing cycle
  const getMonthlyPrice = (): number => {
    switch (planType) {
      case PlanType.ESSENTIALS:
        return 59;
      case PlanType.GROWTH:
        return 109;
      case PlanType.PREMIER:
        return 490;
      default:
        return 0;
    }
  };

  const getAnnualPrice = (): number => {
    // 11 months for annual billing (1 month free)
    return getMonthlyPrice() * 11;
  };

  const currentPrice =
    billingCycle === BillingCycle.MONTHLY
      ? getMonthlyPrice()
      : getAnnualPrice();

  return (
    <div
  className={`bg-white p-6 rounded-[24px] shadow-xl w-full sm:w-[95%] md:w-[75%] lg:w-[60%] xl:w-[50%] min-h-[500px] h-full flex flex-col justify-between cursor-pointer transition-all duration-300 ${
    isSelected
      ? "border-2 !border-gradient-to-r from-[#6A0DAD] to-[#B22222] rounded-3xl"
      : "hover:shadow-2xl rounded-[24px]"
  }`}
  onClick={() => onSelect(planType)}
  style={{
    borderImage:
      isSelected ? "linear-gradient(to right, #6A0DAD, #B22222) 1" : "none",
  }}
>
      <div className="flex-grow">
        {isPopular && (
          <div className="flex justify-end">
            <div className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white text-sm font-medium px-4 py-2 rounded-bl-2xl rounded-tr-2xl -mr-6 -mt-6 mb-2">
              Most Popular
            </div>
          </div>
        )}
        <h2 className="text-3xl sm:text-2xl md:text-3xl font-bold text-[#1E3A8A] text-center mb-4">
          {name}
        </h2>
        <p className="text-[#474747] font-normal text-base sm:text-lg md:text-xl text-center mb-4">
          {description}
        </p>
        <p className="text-4xl sm:text-3xl font-bold mt-4 text-center text-[#170F49] flex items-center justify-center mb-4">
          ${currentPrice.toFixed(2)}
          <span className="text-lg sm:text-base text-[#474747] font-light ml-1">
            /{billingCycle.toLowerCase() === "monthly" ? "monthly" : "year"}
          </span>
        </p>
        {billingCycle === BillingCycle.ANNUAL && (
          <p className="text-gray-500 text-center mb-4">
            ${(getMonthlyPrice() * 12).toFixed(2)}/year{" "}
            <span className="text-[#00BA54]"> (Save 1 Month)</span>
          </p>
        )}
      </div>

      <button
        className={`w-full py-3 rounded-lg flex items-center justify-center transition-colors ${
          isSelected
            ? "text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222]"
            : "text-[#1E3A8A] border border-[#1E3A8A] hover:bg-gray-50"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(planType);
        }}
      >
        {isSelected ? "Selected" : "Select Plan"}
      </button>

      <div className="flex-grow mt-4">
        <h3 className="font-semibold text-lg sm:text-xl mb-3">
          What's included
        </h3>
        <ul className="list-none mt-2 text-gray-600 space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <span className="text-[#6B21A8] mr-2 mt-1 flex-shrink-0">✔</span>
              <span>{feature.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-[#F1F2FF] p-3 rounded-[14px] mt-4">
        <p className="text-[#1E3A8A] text-center">
          Best for individual therapists who want to provide CBT-based AI
          support for clients between sessions.
        </p>
      </div>
    </div>
  );
};

export default PlanCard;
