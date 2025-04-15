import { ROUTE_PRACTITIONERS_DETAILS } from "@routes/Constants";
import { KeyIcon, PencilIcon, ActionDeleteIcon } from "@svg";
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
  userRole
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
      name: "Practice Name",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.practice_name}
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
      name: "License #",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          {row.license_number || "N/A"}
        </div>
      ),
    },
    {
      name: "Status",
      selector: (row: any) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer"
        >
          <span className={`inline-block px-2 py-1 rounded-full text-sm ${row.status === "Active" ? "bg-green-100 text-green-800" :
              row.status === "Inactive" ? "bg-red-100 text-red-800" :
                "bg-yellow-100 text-yellow-800"
            }`}>
            {row.status || (row.isActive ? "Active" : "Inactive")}
          </span>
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
                title="Edit Practitioner"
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
               <div>
               <RiLockPasswordLine size={20} />
               </div>
              </div>
              <div
                className="p-2 bg-gray-100 rounded-md cursor-pointer hover:bg-gray-200"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteClick(row);
                }}
                title="Delete Practitioner"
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