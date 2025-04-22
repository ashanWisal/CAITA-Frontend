import { useState, useRef, useEffect } from "react";
import { Toggle } from "@components/toggle";
import { PractitionerDataProps } from "@data/data";
import {
  ActionDeleteIcon,
  ActionEditIcon,
  ApproveIcon,
  PendingIcon,
  RejectIcon,
  ThreeDotIcon,
} from "@svg";

interface ClientTableProps {
  navigate: (path: string) => void;
}

interface ActionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onAction: (action: string, rowId: string) => void;
  rowId: string;
}

const ActionPopup = ({
  isOpen,
  onClose,
  onAction,
  rowId,
}: ActionPopupProps) => {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={popupRef}
      className="absolute right-8 z-10 bg-white shadow-lg rounded-md py-2 w-40 border border-gray-200"
    >
      <div
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
        onClick={() => onAction("view", rowId)}
      >
        <ActionEditIcon />
        <span>View Details</span>
      </div>
      <div
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
        onClick={() => onAction("approve", rowId)}
      >
        <ApproveIcon />
        <span>Approve</span>
      </div>
      <div
        className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
        onClick={() => onAction("reject", rowId)}
      >
        <RejectIcon />
        <span>Reject</span>
      </div>
    </div>
  );
};

export const DataListing = ({ navigate }: ClientTableProps) => {
  const [activePopup, setActivePopup] = useState<string | null>(null);

  const handleAction = (action: string, rowId: string) => {
    console.log(`Action: ${action} on row ${rowId}`);

    if (action === "view") {
      navigate(`/practitioner/details/${rowId}`);
    } else if (action === "approve") {
    } else if (action === "reject") {
    }

    setActivePopup(null);
  };

  return [
    {
      name: "Clinician Name",
      selector: (row: PractitionerDataProps) => (
        <div className="flex gap-2 items-center">
          <span className="text-[#4B5675]">{row?.name}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Contact Information",
      minWidth: "300px",
      grow: 0,
      selector: (row: PractitionerDataProps) => (
        <div className="flex flex-col text-[#4B5675] py-2">
          <span>{row.contactNo}</span>
          <span>{row.contactInformation}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Practice Name",
      selector: (row: PractitionerDataProps) => (
        <span className="text-[#4B5675]">{row.address}</span>
      ),
      sortable: true,
    },
    {
      name: "Address",
      selector: (row: PractitionerDataProps) => (
        <span className="text-[#4B5675]">{row.clients}</span>
      ),
      sortable: true,
    },
    {
      name: "Request Date",
      selector: (row: PractitionerDataProps) => (
        <span className="text-[#4B5675]">March 7, 2025</span>
      ),
      sortable: true,
    },
    {
      name: "Status",
      selector: (row: PractitionerDataProps) => {
        const statuses = ["Approved", "Pending", "Rejected"];
        const statusIndex = parseInt(row.id) % 3;
        const status = statuses[statusIndex];

        let bgColor;
        let textColor;
        let StatusIcon;

        switch (status) {
          case "Approved":
            bgColor = "bg-[#EBF9F1]";
            textColor = "text-[#00BA54]";
            StatusIcon = ApproveIcon;
            break;
          case "Rejected":
            bgColor = "bg-[#F9EDED]";
            textColor = "text-[#B22222]";
            StatusIcon = RejectIcon;
            break;
          case "Pending":
            bgColor = "bg-[#F7F2E7]";
            textColor = "text-[#D19406]";
            StatusIcon = PendingIcon;
            break;
          default:
            bgColor = "bg-gray-100";
            textColor = "text-gray-600";
            StatusIcon = ThreeDotIcon;
        }

        return (
          <div
            className={`px-3 py-2 rounded-lg ${bgColor} ${textColor} text-xs font-medium inline-flex items-center gap-2`}
          >
            {StatusIcon && <StatusIcon />}
            {status}
          </div>
        );
      },
      sortable: true,
    },
    {
      name: "Action",
      selector: (row: PractitionerDataProps) => (
        <div className="flex gap-2 relative">
          <div
            className="flex gap-2 cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setActivePopup(activePopup === row.id ? null : row.id);
            }}
          >
            <span>
              <ThreeDotIcon />
            </span>
          </div>
          <ActionPopup
            isOpen={activePopup === row.id}
            onClose={() => setActivePopup(null)}
            onAction={handleAction}
            rowId={row.id}
          />
        </div>
      ),
      sortable: false,
    },
  ];
};
