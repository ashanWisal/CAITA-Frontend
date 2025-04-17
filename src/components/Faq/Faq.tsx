import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

const faqs = [
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes, you can switch plans at any time based on your needs. Upgrades will be applied immediately with prorated billing, and downgrades will take effect at the start of your next billing cycle. Our team is here to support your growth at every stage.",
  },
  {
    question: "Is CAITA HIPAA compliant?",
    answer:
      "Yes, all CAITA plans include HIPAA-compliant data protection. We take privacy and security seriously and ensure all client data is encrypted and stored securely.",
  },
  {
    question: "How does the 14-day free trial work?",
    answer:
      "You can try any CAITA plan free for 14 days. No credit card is required to start, and you’ll have access to all features included in your selected plan during the trial period.",
  },
];

export default function FaqFix() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-7xl mx-auto py-10">
      <h2 className="text-[36px] font-bold text-center mb-6 text-[#111827]">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg overflow-hidden"
          >
            <button
              className="w-full flex  items-center p-4 text-left text-lg font-medium bg-white "
              onClick={() => toggleFAQ(index)}
            >
              {openIndex === index ? (
                <span className="cursor-pointer">
                  <FaMinus />
                </span>
              ) : (
                <span className="cursor-pointer">
                  {" "}
                  <FaPlus />
                </span>
              )}
              <span className="ml-3 text-[18px] text-[#111827]">
                {faq?.question}
              </span>
            </button>
            {openIndex === index && (
              <div className="p-4 bg-gray-50 text-[#474747] text-[16px]">
                {faq?.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
