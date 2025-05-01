import React, { useState } from "react";
import credit_card from "@assets/images/credit-card.svg";
import visa from "@assets/images/visa.svg";
import { CrossIcon } from "@svg";

const ChangeCardModal = ({ onClose }: any) => {
  const [cardHolderName, setCardHolderName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Process the card change here
    // You can add validation and API calls as needed

    // Close the modal after submission
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4">
        <div className="flex justify-between items-center border-b border-gray-200 p-4">
          <h2 className="text-[14px] font-medium text-gray-800">Change Card</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 cursor-pointer"
          >
           <CrossIcon/>
          </button>
        </div>

        <div className="p-4">
          <h3 className="text-lg font-medium mb-4">New Card</h3>

          <div className="flex justify-end mb-4 space-x-2">
            <img src={visa} alt="Visa" className="h-6" />
            <img src={credit_card} alt="Mastercard" className="h-6" />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  htmlFor="cardHolderName"
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  Card Holder Name
                </label>
                <input
                  type="text"
                  id="cardHolderName"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
                  placeholder="Enter Card Holder Name"
                  value={cardHolderName}
                  onChange={(e) => setCardHolderName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="cardNumber"
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  Card Number
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
                  placeholder="•••• •••• •••• ••••"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  required
                />
              </div>

              {/* Adjust the grid layout for CVV and Expiry Date */}
              <div>
                <label
                  htmlFor="cvv"
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  CVV
                </label>
                <input
                  type="text"
                  id="cvv"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
                  placeholder="123"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value)}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="expiryDate"
                  className="block text-[16px] font-normal text-[#111B31] mb-1"
                >
                  Expiry Date
                </label>
                <input
                  type="text"
                  id="expiryDate"
                  className="w-full p-2 border border-gray-300 rounded focus:ring-purple-500 focus:border-purple-500"
                  placeholder="MM/YYYY"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-gradient-to-r from-purple-800 to-red-700 text-white font-medium py-2 px-6 rounded hover:opacity-90 transition-opacity"
              >
                Change Card
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangeCardModal;
