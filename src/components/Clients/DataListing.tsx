// import Toggle from 'react-toggle';
// import 'react-toggle/style.css';
 import { ActionDeleteIcon, ActionEditIcon,} from "@svg";
 import ProfileImage from "@assets/Images/ProfileImage.png"
import { ClientDataProps } from "@data/data";
 
interface ClientTableProps {
  handleEditClick: () => void;
  navigate: (path: string) => void;

}

export const DataListing = ({ handleEditClick, }: ClientTableProps) => {
  return [
    {
      name: "Client Name",
      selector: (row: ClientDataProps) => (
        <div className="flex gap-2 items-center">
        <img src={row?.profilePicture ? row?.profilePicture : ProfileImage} alt="" className="rounded-full w-[30px] h-[30px]"/>
        <span>{row?.name}</span>
      </div>
      ),
      sortable: true,
    },
    {
      name: "Contact Information",
      minWidth: "300px", 
      grow: 0, 
      selector: (row: ClientDataProps) => row.information,
      sortable: true,
    },
    {
      name: "Gender",
      selector: (row: ClientDataProps) => row.gender,
      sortable: true,
    },
    {
      name: "Age",
      selector: (row: ClientDataProps) => row.age,
      sortable: true,
    },
    {
      name: "Last Usage",
      selector: (row: ClientDataProps) => row?.lastUsage,
      sortable: true,
    },
    //   {
    //     name: 'Active / In-active',
    //     selector: (row: ClientData) => (
    //         <Toggle
    //           checked={row?.isActive === true}
    //           onChange={() => handleToggleStatus(row)}
    //           icons={false}
    //           className="cursor-pointer"
    //         />
    //     ),
    //     sortable: false,
    //   },
    {
      name: "Action",
      selector: (_row: ClientDataProps) => (
        <span className="flex gap-2">
          <div className="flex gap-2 cursor-pointer">
          {/* <span
              onClick={() =>navigate(`/clients/${_row.id}`)} 
              className="cursor-pointer"
            >
            <ActionEyeIcon />

            </span> */}
            <span onClick={handleEditClick}>
              <ActionEditIcon />
            </span>

            <ActionDeleteIcon />
          </div>
        </span>
      ),
      sortable: false,
    },
  ];
};
