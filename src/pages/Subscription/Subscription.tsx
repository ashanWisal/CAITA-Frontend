import React, { useState } from "react";
import PayementCards from "./components/PayementCards";
import { BaseDataTable } from "@components/BaseDataTable";
import InvoiceData from "./components/InvoiceData";
import { invoiceData } from "@data/data";

const Subscription = () => {
  const [showPricing, setShowPricing] = useState(false); // Lifted showPricing state

  const togglePricing = () => {
    setShowPricing((prev) => !prev);
  };

  return (
    <div className="p-8">
      <PayementCards showPricing={showPricing} togglePricing={togglePricing} />

      {!showPricing && (
        <div className="mt-8">
          <h1 className="font-bold text-[20px]">Invoice</h1>
          <p className="font-medium text-[14px] text-[#474747]">
            Effortlessly handle your billing and invoices right here.
          </p>
        </div>
      )}

      {!showPricing && (
        <div className="mt-8">
          <div className="overflow-x-auto flex-1 -mx-3 sm:mx-0">
            <div className="min-w-full">
              <BaseDataTable
                customStyles={{
                  headRow: {
                    style: {
                      background: "#FCFCFC",
                      color: "#78829D",
                      borderRadius: "5px",
                      fontSize: "12px",
                      fontWeight: "500",
                    },
                  },
                  headCells: {
                    style: {
                      borderRight: "1px solid #d1d5db",
                      padding: "8px 4px",
                      "&:last-child": {
                        borderRight: "none",
                      },
                    },
                  },
                  cells: {
                    style: {
                      borderRight: "1px solid #d1d5db",
                      padding: "8px 4px",
                      fontSize: "12px",
                      "&:last-child": {
                        borderRight: "none",
                      },
                    },
                  },
                  pagination: {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      borderTopStyle: "solid",
                      borderTopWidth: "1px",
                      borderTopColor: "#e5e7eb",
                      padding: "12px 4px",
                    },
                  },
                }}
                columns={InvoiceData()}
                data={invoiceData}
                pagination
                paginationServer
                progressPending={false}
                paginationTotalRows={invoiceData.length}
                onChangePage={(page) => console.log("Page changed to:", page)}
                onChangeRowsPerPage={(perPage) =>
                  console.log("Rows per page changed to:", perPage)
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Subscription;
