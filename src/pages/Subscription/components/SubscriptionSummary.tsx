import React, { useState, useEffect } from "react";
import { SubscriptionDto, PlanType, BillingCycle } from "../types/index.types";
import SubscriptionApi from '@api/subscriptionApi';
interface SubscriptionSummaryProps {
  onUpgradeClick: () => void;
}

const SubscriptionSummary: React.FC<SubscriptionSummaryProps> = ({ onUpgradeClick }) => {
  const [subscription, setSubscription] = useState<SubscriptionDto | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const subscriptionApi = new SubscriptionApi();
  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await subscriptionApi.getSubscription();
        if (response.success && response.data) {
          setSubscription(response.data);
        }
      } catch (err: any) {
        setError("Could not load subscription details");
        console.error("Error fetching subscription:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  // Format plan name for display
  const formatPlanName = (planType: PlanType): string => {
    switch (planType) {
      case PlanType.ESSENTIALS:
        return "Essentials Plan";
      case PlanType.GROWTH:
        return "Growth Plan";
      case PlanType.PREMIER:
        return "Premier Plan";
      default:
        return "Unknown Plan";
    }
  };

  // Format billing cycle for display
  const formatBillingCycle = (cycle: BillingCycle): string => {
    return cycle === BillingCycle.MONTHLY ? "Monthly" : "Annual";
  };

  return (
    <div className="w-full">
      <div className="sm:flex items-center text-[20px] justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">
          Current Plan Summary
        </h2>
        <button
          onClick={onUpgradeClick}
          className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white font-normal text-[14px] py-4 px-7 rounded-xl transition-colors cursor-pointer"
        >
          Upgrade/downgrade
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {loading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
          </div>
        ) : error ? (
          <div className="text-red-600 py-2">
            {error}
          </div>
        ) : subscription ? (
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Subscription Tier</p>
              <p className="text-lg font-semibold text-gray-900">
                {formatPlanName(subscription.planType)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Billing Cycle</p>
              <p className="text-lg font-semibold text-gray-900">
                {formatBillingCycle(subscription.billingCycle)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Cost</p>
              <p className="text-lg font-semibold text-gray-900">
                ${subscription.amount.toFixed(2)}
              </p>
            </div>

            {subscription.additionalClientAccounts > 0 && (
              <div>
                <p className="text-sm text-gray-500">Additional Clients</p>
                <p className="text-lg font-semibold text-gray-900">
                  {subscription.additionalClientAccounts}
                </p>
              </div>
            )}

            {subscription.additionalPractitionerAccounts > 0 && (
              <div>
                <p className="text-sm text-gray-500">Additional Practitioners</p>
                <p className="text-lg font-semibold text-gray-900">
                  {subscription.additionalPractitionerAccounts}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-gray-600 mb-4">No active subscription found</p>
            <button
              onClick={onUpgradeClick}
              className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white font-normal text-[14px] py-4 px-7 rounded-xl transition-colors"
            >
              Subscribe Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionSummary;