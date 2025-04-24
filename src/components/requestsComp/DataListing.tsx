import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Toggle } from "@components/toggle";
import { PractitionerDataProps } from "@data/data";
import {
  ApproveIcon,
  GrayCircleIcon,
  PendingIcon,
  RejectIcon,
  SimpleEyeIcon,
  ThreeDotIcon,
} from "@svg";
import { useNavigate } from "react-router";
import {
  ROUTE_VIEW_DETAILS,
  ROUTE_VIEW_DETAILS_REQUEST,
} from "@routes/Constants";

interface ClientTableProps {
  navigate: (path: string) => void;
}

interface DropdownMenuProps {
  isOpen: boolean;
  position: { top: number; left: number };
  onViewDetails: () => void;
  onReject: () => void;
}

const DropdownMenu = ({
  isOpen,
  position,
  onViewDetails,
  onReject,
}: DropdownMenuProps) => {
  if (!isOpen) return null;

  const navigate = useNavigate();

  return createPortal(
    <div
      className="fixed bg-white rounded-md shadow-lg z-50 border border-gray-200 dropdown-menu"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: "214px",
      }}
    >
      <div className="w-[70%]">
        <div className="py-1">
          <div
            className="flex items-center hover:bg-gray-100 cursor-pointer"
            onClick={() => navigate(ROUTE_VIEW_DETAILS_REQUEST)}
          >
            <div className="px-2">
              <SimpleEyeIcon />
            </div>
            <div className="flex">
              <div className="block w-full text-left px-2 py-2 text-sm text-[#475569F1]">
                View Details
              </div>
            </div>
          </div>
          <div
            className="flex items-center hover:bg-gray-100 cursor-pointer"
            onClick={onViewDetails}
          >
            <div className="px-2">
              <GrayCircleIcon />
            </div>
            <div className="flex">
              <div className="block w-full text-left px-2 py-2 text-sm  text-[#475569F1]">
                Approve
              </div>
            </div>
          </div>
          <div className="flex items-center hover:bg-gray-100 cursor-pointer">
            <div className="px-2">
              <RejectIcon />
            </div>
            <div className="flex-1">
              <div
                onClick={onReject}
                className="block w-full text-left px-2 py-2 text-sm  text-[#475569F1]"
              >
                Reject
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export const DataListing = ({ navigate }: ClientTableProps) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const iconRefs = useRef<{ [key: string]: HTMLSpanElement | null }>({});

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (openDropdownId && !event.target) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdownId]);

  const toggleDropdown = (rowId: string, event: React.MouseEvent) => {
    event.stopPropagation();

    if (openDropdownId === rowId) {
      setOpenDropdownId(null);
      return;
    }

    const icon = iconRefs.current[rowId];
    if (icon) {
      const rect = icon.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 5,
        left: rect.left - 220 + rect.width / 2,
      });
    }

    setOpenDropdownId(rowId);
  };

  const handleViewDetails = (row: PractitionerDataProps) => {
    navigate(`/view-details`);
    setOpenDropdownId(null);
  };

  const handleReject = (row: PractitionerDataProps) => {
    console.log(`Rejected practitioner: ${row.id}`);
    setOpenDropdownId(null);
  };

  return [
    {
      name: "First Name",
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex gap-2 items-center text-[#4B5675] cursor-pointer  hover:!underline-none hover:!border-0"
        >
          <span>{row?.name}</span>
        </div>
      ),
    },
    {
      name: "Last Name",
      minWidth: "300px",
      grow: 0,
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row.lastName}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: " Email",
      minWidth: "300px",
      grow: 0,
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row.contactInformation}</span>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Phone Number",
      minWidth: "300px",
      grow: 0,
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => navigate("/view-details-request")}
          className="flex flex-col text-[#4B5675] py-2 cursor-pointer"
        >
          <span>{row.contactNo}</span>
        </div>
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
      name: "Actions",
      selector: (row: PractitionerDataProps) => (
        <div className="flex justify-center items-center relative">
          <span
            ref={(el) => {
              iconRefs.current[row.id] = el;
            }}
            onClick={(e) => toggleDropdown(row.id, e)}
            className="p-1 cursor-pointer"
          >
            <ThreeDotIcon />
          </span>
          <DropdownMenu
            isOpen={openDropdownId === row.id}
            position={dropdownPosition}
            onViewDetails={() => handleViewDetails(row)}
            onReject={() => handleReject(row)}
          />
        </div>
      ),
      sortable: false,
    },
  ];
};
