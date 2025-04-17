import { ROUTE_PRACTITIONERS_DETAILS } from "@routes/Constants";
import { PencilIcon, ActionDeleteIcon, EditPasswordIcon } from "@svg";
import { NavigateFunction } from "react-router";
import { RiLockPasswordLine } from "react-icons/ri";

interface DataListingProps {
  handleEditClick: (row: any) => void;
  handleResetPasswordClick: (row: any) => void;
  handleDeleteClick: (row: any) => void;
  navigate: NavigateFunction;
  userRole: string;
}

export const DataListing = ({
  handleEditClick,
  handleResetPasswordClick,
  handleDeleteClick,
  navigate,
  userRole,
}: DataListingProps) => {
  const handleRowClick = (row: any) => {
    navigate(`${ROUTE_PRACTITIONERS_DETAILS}/${row.id}`);
  };

  return [
    {
      name: "#",
      cell: (row: any, index: number) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer text-center text-xs sm:text-sm"
        >
          {index + 1}
        </div>
      ),
      width: "40px",
      minWidth: "40px",
      maxWidth: "60px",
    },
    {
      name: "Practice Name",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-xs sm:text-sm font-medium truncate max-w-[120px] sm:max-w-none"
        >
          {row.practice_name}
        </div>
      ),
      minWidth: "120px",
      grow: 1,
      wrap: true,
      
    },
    {
      name: "Email",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-xs sm:text-sm truncate max-w-[150px] sm:max-w-none"
        >
          {row.email}
        </div>
      ),
      minWidth: "150px",
      grow: 1,
      
    },
    {
      name: "Phone",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-xs sm:text-sm truncate"
        >
          {row.phoneNumber}
        </div>
      ),
      minWidth: "120px",
      
      
    },
    {
      name: "Address",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-xs sm:text-sm truncate max-w-[150px] md:max-w-none"
        >
          {row.practice_street_address || "N/A"}
        </div>
      ),
      minWidth: "150px",
      grow: 1,
      
      
    },
    {
      name: "Status",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer"
        >
          <span
            className={`inline-block px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm ${
              row.status === "Active" || row.isActive
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {row.status || (row.isActive ? "Active" : "Inactive")}
          </span>
        </div>
      ),
      minWidth: "90px",
      center: true,
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex gap-1 sm:gap-2 items-center justify-end">
          {userRole === "CLINICAL" && (
            <>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(row);
                }}
                title="Edit Practitioner"
              >
                <PencilIcon  />
              </div>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetPasswordClick(row);
                }}
                title="Reset Password"
              >
                <div>
                  <EditPasswordIcon  />
                </div>
              </div>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteClick(row);
                }}
                title="Delete Practitioner"
              >
                <ActionDeleteIcon  />
              </div>
            </>
          )}
        </div>
      ),
      width: "120px",
      minWidth: "120px",
      maxWidth: "180px",
      right: true,
    },
  ];
};