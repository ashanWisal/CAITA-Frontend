import { ApproveIcon, GrayCircleIcon, PendingIcon, RejectIcon, SimpleEyeIcon, ThreeDotIcon } from "@svg";
import { PractitionerDataProps } from "@data/data";
import { ActionsMenu } from "@components/ActionMenu";
import { useNavigate } from "react-router";
import { ROUTE_VIEW_DETAILS } from "@routes/Constants";

interface ClientTableProps {
  navigate: (path: string) => void;
}

interface requestData {
  _id: string;
  firstName: string;
  lastName?: string;
  email: string;
  address: string;
  clients: string;
  action: string;
  phoneNumber?: string;
  practiceName: string;
  joinDate: string;
  requestDate?: string;
  status?: string;
}

const getStatusStyles = (status: string) => {
  switch (status.toUpperCase()) {
    case "APPROVED":
      return {
        bgColor: "bg-[#EBF9F1]",
        textColor: "text-[#00BA54]",
        Icon: ApproveIcon,
      };
    case "REJECTED":
      return {
        bgColor: "bg-[#F9EDED]",
        textColor: "text-[#B22222]",
        Icon: RejectIcon,
      };
    case "PENDING":
      return {
        bgColor: "bg-[#F7F2E7]",
        textColor: "text-[#D19406]",
        Icon: PendingIcon,
      };
    default:
      return {
        bgColor: "bg-gray-100",
        textColor: "text-gray-600",
        Icon: ThreeDotIcon,
      };
  }
};

const StatusIconRenderer = ({ status }: { status: string }) => {
  const { bgColor, textColor, Icon } = getStatusStyles(status);
  return (
    <div
      className={`px-3 py-2 rounded-lg ${bgColor} ${textColor} text-xs font-medium inline-flex items-center gap-2`}
    >
      <Icon />
      {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
    </div>
  );
};

export const DataListing = ({ navigate }: ClientTableProps) => {
  return [
    {
      name: "First Name",
      selector: (row: requestData) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex gap-2 items-center text-[#4B5675] cursor-pointer"
        >
          <span>{row?.firstName}</span>
        </div>
      ),
    },
    {
      name: "Last Name",
      minWidth: "300px",
      grow: 0,
      selector: (row: requestData) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row?.lastName}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Email",
      minWidth: "300px",
      grow: 0,
      selector: (row: requestData) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row?.email}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Phone Number",
      minWidth: "300px",
      grow: 0,
      selector: (row: requestData) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row?.phoneNumber}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Status",
      selector: (row: requestData) => (
        <StatusIconRenderer status={row.status || "PENDING"} />
      ),
      sortable: true,
    },
    {
      name: "Actions",
      selector: (row: requestData) => (
        <div className="flex justify-center items-center relative">
          <ActionsMenu 
          id={row?._id}
          status={row?.status}
          onViewDetails={() => navigate(`${ROUTE_VIEW_DETAILS}/${row?._id}`)}

          />
        </div>
      ),
      sortable: false,
    },
  ];
};
