import ProfileImage from "@assets/Images/ProfileImage.png";
import { ClientDataProps, CreateClientDto } from "./dtos/Client.dto";
interface ClientTableProps {
  handleEditClick: (client: CreateClientDto) => void;
  navigate: (path: string) => void;
}

export const DataListing = ({ handleEditClick,navigate }: ClientTableProps) => {
  return [
    {
      name: "Client Name",
      selector: (row: ClientDataProps) => (
        <div className="flex gap-2 items-center">
          <img 
            src={row?.profilePicture || ProfileImage} 
            alt={`${row.firstName} ${row.lastName}`} 
            className="rounded-full w-[30px] h-[30px]"
          />
          <span>{row?.firstName}</span>
          <span>{row?.lastName}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Email",
      minWidth: "300px",
      grow: 0,
      selector: (row: ClientDataProps) => row.email, 
      sortable: true,
    },
    {
      name: "Phone Number",
      selector: (row: ClientDataProps) => row.phoneNumber,
      sortable: true,
    },
    {
      name: "Date of Birth",
      selector: (row: ClientDataProps) => row.dob,
      sortable: true,
    },
    {
      name: "Gender",
      selector: (row: ClientDataProps) => row?.gender,
      sortable: true,
    },
    // Note: Exposing passwords in a table is a significant security risk
    // {
    //   name: "Password",
    //   selector: (row: CreateClientDto) => row?.password,
    //   sortable: true,
    // },
    // {
    //   name: "Confirm Password",
    //   selector: (row: CreateClientDto) => row?.confirmPassword,
    //   sortable: true,
    // },
    {
      name: "Profile Picture",
      selector: (row: ClientDataProps) => row?.profilePicture,
      sortable: true,
    },

    {
      name: "Actions",
      cell: (row: CreateClientDto) => (
        <div className="flex gap-2">
          <button 
            onClick={() => handleEditClick(row)}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Edit
          </button>
          {/* Add other action buttons as needed */}
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
    
  ];
};