import { PractitionerDataProps } from "@data/data";
import { ActionDeleteIcon, ActionEditIcon } from "@svg";

interface ClientTableProps {
  handleEditClick: () => void;
  navigate: (path: string) => void;
}

export const DataListing = ({ handleEditClick }: ClientTableProps) => {
  return [
    {
      name: "Practitioner Name",
      selector: (row: PractitionerDataProps) => (
        <div className="flex gap-2 items-center">
          <span>{row?.name}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Contact Information",
      minWidth: "300px",
      grow: 0,
      selector: (row: PractitionerDataProps) => row.contactInformation,
      sortable: true,
    },
    {
      name: "Address",
      selector: (row: PractitionerDataProps) => row.address,
      sortable: true,
    },
    {
      name: "Clients",
      selector: (row: PractitionerDataProps) => row.clients,
      sortable: true,
    },

    {
      name: "Action",
      selector: (_row: PractitionerDataProps) => (
        <span className="flex gap-2">
          <div className="flex gap-2 cursor-pointer">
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
