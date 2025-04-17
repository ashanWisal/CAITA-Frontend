import { ROUTE_CLIENTS_DETAILS } from "@routes/Constants";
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
    navigate(`${ROUTE_CLIENTS_DETAILS}/${row.id}`);
  };

  return [
    {
      name: "#",
      cell: (row: any, index: number) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer text-center text-sm sm:text-base"
        >
          {index + 1}
        </div>
      ),
      width: "40px",
      minWidth: "40px",
    },
    {
      name: "Name",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          {row.profilePicture ? (
            <img
              src={row.profilePicture}
              alt="Profile"
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full mr-1 sm:mr-2 object-cover"
            />
          ) : null}
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.firstName} ${row.lastName}`}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Email",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-sm sm:text-base truncate max-w-[100px] sm:max-w-[150px] lg:max-w-full"
        >
          {row.email}
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Phone",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-sm sm:text-base truncate max-w-[80px] sm:max-w-full"
        >
          {row.phoneNumber}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Gender",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-sm sm:text-base"
        >
          {row.gender
            ? row.gender.charAt(0).toUpperCase() + row.gender.slice(1)
            : "N/A"}
        </div>
      ),
      minWidth: "80px",
    },
    {
      name: "Date of Birth",
      selector: (row: any) => (
        <div 
          onClick={() => handleRowClick(row)} 
          className="cursor-pointer text-sm sm:text-base"
        >
          {row.dob ? new Date(row.dob).toLocaleDateString() : "N/A"}
        </div>
      ),
      minWidth: "100px",
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex gap-1 sm:gap-2 items-center">
          {userRole === "CLINICAL" && (
            <>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(row);
                }}
                title="Edit Client"
              >
                <PencilIcon />
              </div>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetPasswordClick(row);
                }}
                title="Reset Password"
              >
                <EditPasswordIcon />
              </div>
              <div
                className="p-1 sm:p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteClick(row);
                }}
                title="Delete Client"
              >
                <ActionDeleteIcon />
              </div>
            </>
          )}
        </div>
      ),
      width: "120px",
      minWidth: "120px",
      right: true,
    },
  ];
};

