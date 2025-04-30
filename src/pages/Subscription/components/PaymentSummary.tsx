import React from "react";
import PaymentSummary1 from "./PaymentSummary1";
import PaymentSummary2 from "./PaymentSummary2";

const PaymentSummary = () => {
  return (
    <div className="flex">
      <div>
        <PaymentSummary1 />
      </div>

      <div>
        <PaymentSummary2 />
      </div>
    </div>
  );
};

export default PaymentSummary;
