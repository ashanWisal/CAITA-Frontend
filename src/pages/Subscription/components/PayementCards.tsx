import SubscriptionApi from '@api/subscriptionApi';
import StripeWrapper from "@components/common/stripe/StripeWrapper";
import React, { useEffect, useState } from "react";
import ChangeCardModal from "../modals/ChangeCardModal";
import PaymentMethodCard from "./PaymentMethodCard";
import PricingCards from "./PricingCards";
import SubscriptionSummary from "./SubscriptionSummary";


interface PaymentCardsProps {
  showPricing: boolean;
  togglePricing: () => void;
}

const PayementCards: React.FC<PaymentCardsProps> = ({ showPricing, togglePricing }) => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const subscriptionApi = new SubscriptionApi();

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const response = await subscriptionApi.getSubscription();
        if (response.success && response.data) {
          setSubscription(response.data);
        }
      } catch (err) {
        console.log("No active subscription found or error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const handleModalOpen = () => {
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
    // Refresh subscription data when modal is closed (in case payment method was updated)
    fetchSubscriptionData();
  };

  const fetchSubscriptionData = async () => {
    try {
      setLoading(true);
      const response = await subscriptionApi.getSubscription();
      if (response.success && response.data) {
        setSubscription(response.data);
      }
    } catch (err) {
      console.log("Error refreshing subscription data:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mx-auto py-4 px-0">
      {showPricing ? (
        <StripeWrapper>
          <PricingCards />
        </StripeWrapper>
      ) : (
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <SubscriptionSummary onUpgradeClick={togglePricing} />

          <div className="w-full lg:w-1/2 mt-2">
            <PaymentMethodCard onChangeCard={handleModalOpen} />
          </div>
        </div>
      )}

      {isOpenModal && (
        <StripeWrapper>
          <ChangeCardModal onClose={closeModal} />
        </StripeWrapper>
      )}
    </div>
  );
};

export default PayementCards;