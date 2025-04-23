import { Toggle } from "@components/toggle";
import { PractitionerDataProps, PractitionerDummyData } from "@data/data";
import { ROUTE_VIEW_DETAILS } from "@routes/Constants";
import {
  ActionDeleteIcon,
  ActionEditIcon,
  DeleteIcon,
  EyeIcon,
  ThreeDotIcon,
} from "@svg";
import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";

interface DropdownMenuProps {
  isOpen: boolean;
  position: { top: number; left: number };
  onViewDetails: () => void;
  onReject: () => void;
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
        <div className="flex items-center hover:bg-gray-100" onClick={()=> navigate(ROUTE_VIEW_DETAILS)}>
          <div className="px-2" >
            <EyeIcon />
          </div>
          <div className="flex-1">
            <button
              
              className="block w-full text-left px-2 py-2 text-sm text-gray-700"
            >
              View Details
            </button>
          </div>
        </div>
        <div className="flex items-center hover:bg-gray-100">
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
        </div>
      </div>
    </div>,
    document.body
  );
};

interface ClientTableProps {
  navigate: (path: string) => void;
}


export const DataListing = ({ navigate }: ClientTableProps) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({});
  const [dropdownPosition, setDropdownPosition] = useState<DropdownPosition>({
    top: 0,
    left: 0,
  });

  const handleRowClick = (row: any) => {
      navigate(`${ROUTE_VIEW_DETAILS}`);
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
    const initialStates: Record<string, boolean> = {};
    PractitionerDummyData.forEach((practitioner) => {
      initialStates[practitioner.id] = false;
    });
    setToggleStates(initialStates);
  }, []);

  const handleViewDetails = (row: PractitionerDataProps) => {
    navigate(`/details/${row.id}`);
    setOpenDropdownId(null);
  };

  const handleReject = (row: PractitionerDataProps) => {
    console.log("Rejecting:", row);
    setOpenDropdownId(null);
  };

  const handleToggleChange = (rowId: string, newState: boolean) => {
    setToggleStates((prevStates) => ({
      ...prevStates,
      [rowId]: newState,
    }));

    console.log(
      `Status for row ${rowId} changed to ${newState ? "active" : "inactive"}`
    );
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

  // Simple cell component for consistent rendering with specific text color
  const TextCell = (content: string) => (
    <div className="text-sm" style={{ color: "#4B5675" }}>
      {content}
    </div>
  );

  // Column configurations with proper sizing
  return [

    {
      name: "Client Name",
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.name} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
  
    {
      name: "Contact Information",
      selector: (row: PractitionerDataProps) => (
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
      selector: (row: PractitionerDataProps) => (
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
      selector: (row: PractitionerDataProps) => (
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
      name: "Clients",
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.clients} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Join Date",
      selector: (row: PractitionerDataProps) => (
        <div
          onClick={() => handleRowClick(row)}
          className="cursor-pointer flex items-center"
        >
          
          <span className="text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px] lg:max-w-full">
            {`${row.joinDate} `}
          </span>
        </div>
      ),
      minWidth: "120px",
    },
    {
      name: "Active/In-active",
      selector: (row: PractitionerDataProps) => (
        <div className="flex justify-center items-center">
          <Toggle
            checked={toggleStates[row.id] || false}
            onChange={(value) => handleToggleChange(row.id, value)}
          />
        </div>
      ),
      sortable: true,
    },
    {
      name: "Details",
      selector: (row: PractitionerDataProps) => (
        <div className="flex justify-center items-center">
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
