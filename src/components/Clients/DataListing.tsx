import { ROUTE_CLIENTS_DETAILS } from "@routes/Constants";
import { KeyIcon, PencilIcon, ActionDeleteIcon } from "@svg";
import { NavigateFunction } from "react-router";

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
  userRole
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
          className="cursor-pointer text-center"
        >
          {index + 1}
        </div>
      ),
      width: "60px",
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
              className="w-8 h-8 rounded-full mr-2 object-cover"
            />
          ) : null}
          <span>{`${row.firstName} ${row.lastName}`}</span>
        </div>
      ),
    },
    {
      name: "Email",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.email}
        </div>
      ),
    },
    {
      name: "Phone",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.phoneNumber}
        </div>
      ),
    },
    {
      name: "Gender",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.gender ? row.gender.charAt(0).toUpperCase() + row.gender.slice(1) : "N/A"}
        </div>
      ),
    },
    {
      name: "Date of Birth",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.dob ? new Date(row.dob).toLocaleDateString() : "N/A"}
        </div>
      ),
    },
    {
      name: "Actions",
      cell: (row: any) => (
        <div className="flex gap-2 items-center">
          {userRole === "CLINICAL" && (
            <>
              <div
                className="p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(row);
                }}
                title="Edit Client"
              >
                <PencilIcon />
              </div>
              <div
                className="p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleResetPasswordClick(row);
                }}
                title="Reset Password"
              >
                <KeyIcon />
              </div>
              <div
                className="p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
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
      width: "180px",
      right: true,
    },
  ];
};