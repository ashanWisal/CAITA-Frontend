
import { Invoice } from '@data/data';


const InvoiceData = () => {
  return [
    {
      name: "Invoice ID",
      selector: (row: Invoice) => (
        <div className="font-medium text-sm sm:text-base">
          {row.id}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Plan",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base">
          {row.plan}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Price",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base">
          {row.price}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Add-ons",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base">
          {row.addOns}
        </div>
      ),
      minWidth: "200px",
    },
    {
      name: "Add-Ons Price",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base">
          {row.addOnsPrice}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Add-Ons Quantity",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base text-center">
          {row.addOnsQuantity}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Total",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base font-medium">
          {row.total}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Billing Date",
      selector: (row: Invoice) => (
        <div className="text-sm sm:text-base">
          {row.billingDate}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Status",
      cell: (row: Invoice) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          row.status === "Paid" 
            ? "bg-green-100 text-green-800" 
            : "bg-yellow-100 text-yellow-800"
        }`}>
          {row.status}
        </span>
      ),
      minWidth: "100px",
    },
  ];
};

export default InvoiceData;