import React from 'react';
import { BillingCycle, PlanType } from '../types/index.types';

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

    const currentPrice = billingCycle === BillingCycle.MONTHLY
        ? getMonthlyPrice()
        : getAnnualPrice();

    return (
        <div
            className={`bg-white p-6 rounded-xl shadow-xl md:w-[25%] h-[850px] flex flex-col justify-between cursor-pointer transition-all duration-300 ${isSelected ? "ring-2 ring-purple-700" : "hover:shadow-2xl"
                }`}
            onClick={() => onSelect(planType)}
        >
            <div>
                {isPopular && (
                    <div className="relative w-max">
                        <div className="absolute -top-7 left-48 bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white text-xs font-normal px-4 py-2 rounded-bl-2xl w-[150px] rounded-r-sm rounded rounded-tr-3xl">
                            Most Popular
                        </div>
                    </div>
                )}
                <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">{name}</h2>
                <p className="text-[#474747] font-normal text-[16px] flex text-center justify-center">{description}</p>
                <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
                    ${currentPrice.toFixed(2)}
                    <span className="text-[18px] text-[#474747] font-light">/{billingCycle.toLowerCase() === 'monthly' ? 'monthly' : 'year'}</span>
                </p>
                {billingCycle === BillingCycle.ANNUAL && (
                    <p className="text-gray-500 flex justify-center">
                        ${(getMonthlyPrice() * 12).toFixed(2)}/year <span className="text-[#00BA54]"> (Save 1 Month)</span>
                    </p>
                )}
            </div>

            <button
                className={`w-[300px] h-[53px] rounded-lg flex items-center justify-center transition-colors ${isSelected
                        ? "text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222]"
                        : "text-[#1E3A8A] border border-[#1E3A8A] hover:bg-gray-50"
                    }`}
                onClick={() => onSelect(planType)}
            >
                {isSelected ? "Selected" : "Select Plan"}
            </button>

            <div>
                <h3 className="font-semibold">What's included</h3>
                <ul className="list-none mt-2 text-gray-600">
                    {features.map((feature, index) => (
                        <li key={index} className={`flex items-start ${index % 2 === 1 ? 'my-2' : ''}`}>
                            <span className="text-[#6B21A8] mr-2 mt-1">✔</span>
                            {feature.text}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
                <p className="text-[#1E3A8A] text-center">
                    Best for individual therapists who want to provide CBT-based AI support for clients between sessions.
                </p>
            </div>
        </div>
    );
};

export default PlanCard;