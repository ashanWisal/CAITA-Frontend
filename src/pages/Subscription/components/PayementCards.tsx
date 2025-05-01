import React from "react";
import ChangeCardModal from "../modals/ChangeCardModal";
import { PricingComp } from "@components/PricingComp";
import { Pricing } from "@pages/Pricing";
import PricingCards from "./PricingCards";

const PayementCards = ({ showPricing, togglePricing }:any) => {
  const [isOpenModal, setIsOpenModal] = React.useState(false);

  const handleModalOpen = () => {
    setIsOpenModal(true);
  };

  const closeModal = () => {
    setIsOpenModal(false);
  };

  return (
    <div className="w-full mx-auto py-4 px-0">
      {showPricing ? (
        <PricingCards/> // Only render PricingComp when showPricing is true
      ) : (
        <div className="flex flex-col lg:flex-row justify-between gap-4">
          <div className="w-full lg:w-1/2">
            <div className="sm:flex items-center text-[20px] justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">
                Current Plan Summary
              </h2>
              <button
                onClick={togglePricing} // Toggle Pricing visibility
                className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white font-normal text-[14px] py-2 px-6 rounded transition-colors"
              >
                Upgrade/downgrade
              </button>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-500">Subscription Tier</p>
                  <p className="text-lg font-semibold text-gray-900">
                    Growth Plan
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Billing Cycle</p>
                  <p className="text-lg font-semibold text-gray-900">Monthly</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Cost</p>
                  <p className="text-lg font-semibold text-gray-900">$99.00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 mt-2">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Payment Method
            </h2>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center">
                    <div className="flex h-8 w-12">
                      <div className="relative h-8 w-12">
                        <div className="absolute bg-red-500 rounded-full h-5 w-5 top-1.5 left-1.5"></div>
                        <div className="absolute bg-yellow-400 rounded-full h-5 w-5 top-1.5 left-5 opacity-80"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      Master Card
                    </p>
                    <p className="text-xs text-gray-500">•••• •••• •••• 4002</p>
                    <p className="text-xs text-gray-500">Expiry on 20/2024</p>
                  </div>
                </div>

                <button
                  onClick={handleModalOpen}
                  className="bg-purple-100 hover:bg-purple-200 text-purple-800 px-4 py-2 rounded-md text-sm transition-colors"
                >
                  Change Card
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isOpenModal && <ChangeCardModal onClose={closeModal} />}
    </div>
  );
};

export default PayementCards;
