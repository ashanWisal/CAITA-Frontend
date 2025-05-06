import { Toggle } from "@components/toggle";
import { ROUTE_VIEW_DETAILS_CLINICIAN } from "@routes/Constants";
import { DeleteIcon, EyeIcon, ThreeDotIcon } from "@svg";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { ClinicalDto } from "../dtos/Clinical.dto";
import { ClientStatus } from "../types/index.types";

interface DropdownMenuProps {
  isOpen: boolean;
  position: { top: number; left: number };
  onViewDetails: () => void;
  onReject: () => void;
  clinician: ClinicalDto;
}

interface DropdownPosition {
  top: number;
  left: number;
  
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
        width: "150px",
      }}
    >
      <div className="py-1">
        <div
          className="flex cursor-pointer items-center hover:bg-gray-100"
          onClick={() => onViewDetails()}
        >
          <div className="px-2">
            <EyeIcon />
          </div>
          <div className="flex-1">
            <button className="block w-full cursor-pointer text-left px-2 py-2 text-sm text-gray-700">
              View Details
            </button>
          </div>
        </div>
        {/* <div className="flex items-center hover:bg-gray-100">
          <div className="px-2">
            <DeleteIcon />
          </div>
          <div className="flex-1">
            <button
              onClick={onReject}
              className="block w-full text-left px-2 py-2 text-sm text-gray-700"
            >
              Reject
            </button>
          </div>
        </div> */}
      </div>
    </div>,
    document.body
  );
};

interface ClientTableProps {
  navigate: (path: string) => void;
  clinicians?: ClinicalDto[];
  onStatusChange?: (clinician: ClinicalDto, isActive: boolean) => void;
}

export const DataListing = ({
  navigate,
  clinicians = [],
  onStatusChange,
}: ClientTableProps) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({});
  const [dropdownPosition, setDropdownPosition] = useState<DropdownPosition>({
    top: 0,
    left: 0,
  });

  const handleRowClick = (row: ClinicalDto) => {
    navigate(`${ROUTE_VIEW_DETAILS_CLINICIAN?.replace(":id", row._id as string)}`);
  };

  const iconRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isClickingMenu = (event.target as Element).closest(
        ".dropdown-menu"
      );
      const isClickingIcon = Object.values(iconRefs.current).some(
        (ref) => ref && ref.contains(event.target as Node)
      );

      if (!isClickingMenu && !isClickingIcon) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (clinicians && clinicians.length > 0) {
      const initialStates: Record<string, boolean> = {};
      clinicians.forEach((clinician) => {
        // Set the toggle state based on the status
        initialStates[clinician._id as string] =
          clinician.status === ClientStatus.ACTIVE;
      });
      setToggleStates(initialStates);
    }
  }, [clinicians]);

  const handleViewDetails = (row: ClinicalDto) => {
    navigate(`${ROUTE_VIEW_DETAILS_CLINICIAN?.replace(":id", row._id as string)}`);
  setOpenDropdownId(null);
  };
  

  const handleReject = (row: ClinicalDto) => {
    console.log("Rejecting:", row);
    setOpenDropdownId(null);
  };

  const handleToggleChange = (row: ClinicalDto, newState: boolean) => {
    const rowId = row._id as string;

    // Update the local state
    setToggleStates((prevStates) => ({
      ...prevStates,
      [rowId]: newState,
    }));

    // Call the parent handler
    if (onStatusChange) {
      onStatusChange(row, newState);
    }
  };

  const toggleDropdown = (rowId: string, event: React.MouseEvent) => {
    if (iconRefs.current[rowId]) {
      const rect = iconRefs.current[rowId]!.getBoundingClientRect();

      // Position the dropdown at the three dots icon
      setDropdownPosition({
        top: rect.top,
        left: rect.left - 130, // Position to the left of the icon
      });
    }

    setOpenDropdownId(openDropdownId === rowId ? null : rowId);
  };

  // Column configurations with proper sizing
  return [
    {
      name: "Clinical Name",
      selector: (row: ClinicalDto) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row?.clinicianName} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },

    {
      name: "Email",
      selector: (row: ClinicalDto) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.contactInformation} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Practice Name",
      selector: (row: ClinicalDto) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.practiceName} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Address",
      selector: (row: ClinicalDto) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.address} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },

    {
      name: "Join Date",
      selector: (row: ClinicalDto) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.joinedDate} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Active/In-active",
      selector: (row: ClinicalDto) => (
        <div className="flex justify-center items-center">
          <Toggle
            checked={toggleStates[row._id as string] || false}
            onChange={(value) => handleToggleChange(row, value)}
          />
        </div>
      ),
      sortable: true,
    },
    {
      name: "Details",
      selector: (row: ClinicalDto) => (
        <div className="flex justify-center items-center">
          <span
            ref={(el) => {
              iconRefs.current[row._id as string] = el;
            }}
            onClick={(e) => toggleDropdown(row._id as string, e)}
            className="p-1 cursor-pointer"
          >
            <ThreeDotIcon />
          </span>
          <DropdownMenu
            isOpen={openDropdownId === row._id}
            position={dropdownPosition}
            onViewDetails={() => handleViewDetails(row)}
            onReject={() => handleReject(row)}
            clinician={row}
          />
        </div>
      ),
      sortable: false,
    },
  ];
};
