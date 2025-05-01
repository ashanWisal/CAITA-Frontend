import StripeWrapper from "@components/common/stripe/StripeWrapper";
import React, { useState } from "react";
import InvoiceTable from "./components/InvoiceTable";
import PayementCards from "./components/PayementCards";

const Subscription: React.FC = () => {
  const [showPricing, setShowPricing] = useState(false);

  const togglePricing = () => {
    setShowPricing((prev) => !prev);
  };

  return (
    <div className="p-8">
      <StripeWrapper>
        <PayementCards showPricing={showPricing} togglePricing={togglePricing} />
      </StripeWrapper>

      {!showPricing && (
        <div className="mt-8">
          <h1 className="font-bold text-[20px]">Invoice</h1>
          <p className="font-medium text-[14px] text-[#474747]">
            Effortlessly handle your billing and invoices right here.
          </p>
        </div>
      )}

      {!showPricing && <InvoiceTable />}
    </div>
  );
};

export default Subscription;