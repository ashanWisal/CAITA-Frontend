import React, { useState, useEffect } from "react";
import { InvoiceDto } from "../types/index.types";
import { BaseDataTable } from "@components/BaseDataTable";
import SubscriptionApi from "@api/subscriptionApi";

const InvoiceTable: React.FC = () => {
  const [invoices, setInvoices] = useState<InvoiceDto[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const subscriptionApi = new SubscriptionApi();

  const getStatusExplanation = (status: string): string => {
    if (status === "Unpaid") {
      return "Payment is being processed. This may take a few moments to update.";
    }
    return "";
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const response = await subscriptionApi.getInvoices();
        if (response.success && response.data) {
          // Filter to only show paid invoices with amount
          const filteredInvoices = response.data.filter(
            (invoice: any) =>
              invoice.status === "Paid" && parseFloat(invoice.total) > 0
          );

          // Sort invoices by billing date (newest first)
          const sortedInvoices = filteredInvoices.sort(
            (a: InvoiceDto, b: InvoiceDto) => {
              return (
                new Date(b.billingDate).getTime() -
                new Date(a.billingDate).getTime()
              );
            }
          );
          setInvoices(sortedInvoices);
        } else {
          setError("Failed to load invoices");
        }
      } catch (err: any) {
        setError("Could not load invoices");
        console.error("Error fetching invoices:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  const invoiceColumns = [
    {
      name: "Invoice ID",
      selector: (row: InvoiceDto) => (
        <div className="font-medium text-sm sm:text-base">{row.id}</div>
      ),
      minWidth: "100px",
    },
    {
      name: "Type",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">
          {row.isPlanChange ? (
            <span className="text-purple-700 font-medium">Plan Change</span>
          ) : (
            <span>Regular Billing</span>
          )}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Plan",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">{row.plan}</div>
      ),
      minWidth: "120px",
    },
    {
      name: "Price",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">${row.price}</div>
      ),
      minWidth: "100px",
    },
    {
      name: "Add-ons",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">{row.addOns}</div>
      ),
      minWidth: "200px",
    },
    {
      name: "Add-Ons Price",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">${row.addOnsPrice}</div>
      ),
      minWidth: "120px",
    },
    {
      name: "Total",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base font-medium">${row.total}</div>
      ),
      minWidth: "100px",
    },
    {
      name: "Billing Date",
      selector: (row: InvoiceDto) => (
        <div className="text-sm sm:text-base">{row.billingDate}</div>
      ),
      minWidth: "120px",
    },
    {
      name: "Status",
      cell: (row: InvoiceDto) => (
        <div className="relative group">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              row.status === "Paid"
                ? "bg-green-100 text-green-800"
                : row.status === "Processing"
                ? "bg-blue-100 text-blue-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {row.status}
          </span>

          {(row.status === "Processing" || row.status === "Unpaid") && (
            <div className="absolute z-10 w-48 px-2 py-1 mt-2 text-xs text-white bg-gray-700 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {row.status === "Processing"
                ? "Payment is being processed. This may take a few moments to update."
                : "Payment is pending. Please check your payment method."}
            </div>
          )}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Actions",
      cell: (row: InvoiceDto) => (
        <div>
          {row.pdfUrl && (
            <a
              href={row.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 hover:text-purple-900"
            >
              Download
            </a>
          )}
        </div>
      ),
      minWidth: "100px",
    },
  ];

  // Add a special highlight for the most recent invoice
  if (invoices.length > 0) {
    invoices[0].isNewest = true;
  }

  return (
    <div className="mt-8">
      <div className="overflow-x-auto flex-1 -mx-3 sm:mx-0">
        <div className="min-w-full">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
            </div>
          ) : error ? (
            <div className="text-red-600 py-4 text-center">{error}</div>
          ) : invoices.length === 0 ? (
            <div className="text-gray-600 py-8 text-center">
              No invoices found
            </div>
          ) : (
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
                rows: {
                  style: {
                    backgroundColor: "white",
                    "&:nth-of-type(odd)": {
                      backgroundColor: "#f9fafb",
                    },
                  },
                  highlightOnHoverStyle: {
                    backgroundColor: "#f3f4f6",
                    transitionDuration: "0.15s",
                    transitionProperty: "background-color",
                    outlineWidth: "0",
                  },
                  denseStyle: {
                    minHeight: "32px",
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
              columns={invoiceColumns}
              data={invoices}
              pagination
              paginationServer
              progressPending={false}
              paginationTotalRows={invoices.length}
              onChangePage={(page) => console.log("Page changed to:", page)}
              onChangeRowsPerPage={(perPage) =>
                console.log("Rows per page changed to:", perPage)
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default InvoiceTable;
