import { EnhancePatient } from "@components/EnhancePatient";
import React, { useState } from "react";
import AddOns from "./AddOns";
import PaymentSummary from "./PaymentSummary";

const PricingCards = () => {
  const [showPaymentSummary, setShowPaymentSummary] = useState(false);  

  const handlePaymentSummaryToggle = () => {
    setShowPaymentSummary((prev) => !prev);
  };  

  return (
    <div>
      {!showPaymentSummary ? (
        <div>
          
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-11 p-8">
            {/* Pricing Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-xl md:w-[25%] h-[850px] flex flex-col justify-between">
              <div>
                <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">Essentials Plan</h2>
                <p className="text-[#474747] font-normal text-[16px] flex text-center">For solo practitioners and small practices</p>
                <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
                  $59.00
                  <span className="text-[18px] text-[#474747] font-light">/monthly</span>
                </p>
                <p className="text-gray-500 flex justify-center">
                  $539.00/year <span className="text-[#00BA54]"> (Save 1 Month)</span>
                </p>
              </div>
              <p className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#1E3A8A] border border-[#1E3A8A]">
                Start 14-Day Free Trial
              </p>
              <div>
                <h3 className="font-semibold">What's included</h3>
                <ul className="list-none mt-2 text-gray-600">
                  <li className="flex items-center"><span className="text-[#6B21A8] mr-2">✔</span> 1 Practitioner Account</li>
                  <li className="flex items-center my-2"><span className="text-[#6B21A8] mr-2">✔</span> Up to 10 client accounts</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes</li>
                  <li className="flex items-center my-2"><span className="text-[#6B21A8] mr-2">✔</span> Client Access to CAITA's CBT Modality</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Secure messaging with CAITA for client support</li>
                  <li className="flex items-start my-2"><span className="text-[#6B21A8] mr-2">✔</span> Crisis detection alerts for urgent client needs</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Basic analytics dashboard to track client engagement</li>
                  <li className="flex items-center mt-2"><span className="text-[#6B21A8] mr-2">✔</span> HIPAA-compliant data protection</li>
                </ul>
              </div>
              <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
                <p className="text-[#1E3A8A] text-center">
                  Best for individual therapists who want to provide CBT-based AI support for clients between sessions.
                </p>
              </div>
            </div>

            {/* Pricing Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-[25%] h-[850px] flex flex-col justify-between">
              <div>
                <div className="relative w-max">
                  <div className="absolute -top-7 left-48 bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white text-xs font-normal px-4 py-2 rounded-bl-2xl w-[150px] rounded-r-sm rounded rounded-tr-3xl">
                    Most Popular
                  </div>
                </div>
                <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">Growth Plan</h2>
                <p className="text-[#474747] font-normal text-[16px] justify-center flex text-center">
                  For high-volume clinics and group practices
                </p>
                <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
                  $109.00
                  <span className="text-[18px] text-[#474747] font-light">/monthly</span>
                </p>
                <p className="text-gray-500 flex justify-center">
                  $1,089.00/year <span className="text-[#00BA54]"> (Save 1 Month)</span>
                </p>
              </div>
              <button className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#ffffff] border border-[#1E3A8A] bg-gradient-to-r from-[#6A0DAD] to-[#B22222] ">
                Start 14-Day Free Trial
              </button>
              <div>
                <h3 className="font-semibold">What's included</h3>
                <ul className="list-none mt-2 text-gray-600">
                  <li className="flex items-center"><span className="text-[#6B21A8] mr-2">✔</span> 1 Practitioner Account</li>
                  <li className="flex items-center"><span className="text-[#6B21A8] mr-2 my-2">✔</span> Up to 25 client accounts</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes</li>
                  <li className="flex items-center"><span className="text-[#6B21A8] mr-2">✔</span> All features in the Essentials Plan</li>
                  <li className="flex items-start my-2"><span className="text-[#6B21A8] mr-2">✔</span> Client Access to CAITA's CBT, DBT, & Solution-Focused Modalities</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Advanced analytics with client progress insights</li>
                  <li className="flex items-start my-2"><span className="text-[#6B21A8] mr-2">✔</span> Consult with CAITA for exercises and treatment plan recommendations</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Session summary reports for streamlined documentation</li>
                </ul>
              </div>
              <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
                <p className="text-[#1E3A8A] text-center">
                  Best for individual therapists who want to provide CBT-based AI support for clients between sessions.
                </p>
              </div>
            </div>

            {/* Pricing Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-[25%] h-[850px] flex flex-col justify-between">
              <div>
                <h2 className="text-[32px] font-bold text-[#1E3A8A] flex justify-center">Premier Plan</h2>
                <p className="text-[#474747] font-normal text-[16px] flex justify-center text-center">For high-volume clinics and group practices</p>
                <p className="text-[40px] font-bold mt-4 flex justify-center text-[#170F49] items-center">
                  $490.00
                  <span className="text-[18px] text-[#474747] font-light">/monthly</span>
                </p>
                <p className="text-gray-500 flex justify-center">
                  $4,389.00/year <span className="text-[#00BA54]"> (Save 1 Month)</span>
                </p>
              </div>
              <button className="w-[300px] h-[53px] rounded-lg flex items-center justify-center text-[#1E3A8A] border border-[#1E3A8A]">
                Start 14-Day Free Trial
              </button>
              <div>
                <h3 className="font-semibold">What's included</h3>
                <ul className="list-none mt-2 text-gray-600">
                  <li className="flex items-center"><span className="text-[#6B21A8] mr-2">✔</span> 5 Practitioner Account</li>
                  <li className="flex items-center "><span className="text-[#6B21A8] mr-2 my-2">✔</span> Up to 100 client accounts</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Access to CAITA Scribe – Automatically transcribes sessions and generates structured progress notes</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2 my-2">✔</span> All features in the Growth Plan</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Real-time clinician notifications for crisis alerts</li>
                  <li className="flex items-start my-2"><span className="text-[#6B21A8] mr-2">✔</span> White-labeling options (branding customization)</li>
                  <li className="flex items-start"><span className="text-[#6B21A8] mr-2">✔</span> Consult with CAITA for exercises and treatment plan recommendations</li>
                </ul>
              </div>
              <div className="bg-[#F1F2FF] p-3 rounded-[14px]">
                <p className="text-[#1E3A8A] text-center">
                  Best for individual therapists who want to provide CBT-based AI support for clients between sessions.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-5xl mx-auto p-4 b">
            <h2 className="text-2xl font-bold text-center text-gray-800">Add-Ons</h2>
            <div className="flex flex-col md:flex-row gap-4 py-6">
              <div className="flex-1 p-6 border border-gray-200 rounded-lg">
                <div className="text-center">
                  <h3 className="text-4xl font-bold text-indigo-900">$5</h3>
                  <p className="text-gray-600 mb-4">per user/monthly</p>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Additional Client Accounts</h4>
                  <p className="text-gray-600">Expand your client base beyond your plan's limit</p>
                </div>
              </div>

              <div className="flex-1 p-6 bg-purple-50 border-2 border-purple-500 rounded-lg">
                <div className="text-center">
                  <h3 className="text-4xl font-bold text-indigo-900">$60</h3>
                  <p className="text-gray-600 mb-4">per user/monthly</p>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Additional Practitioner Accounts</h4>
                  <p className="text-gray-600">Expand your team! Each additional practitioner unlocks 20 more client accounts for your practice</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <button onClick={handlePaymentSummaryToggle} className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-md">
                Next
              </button>
            </div>
          </div>
        </div>
      ) : (
        <PaymentSummary />
      )}
    </div>
  );
};

export default PricingCards;
