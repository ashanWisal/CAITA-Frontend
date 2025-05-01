import React, { ReactNode, useState, useEffect } from "react";
import { SideBar } from "@components/SideBar";
import { useSelector } from "react-redux";
import { isLoader } from "@redux/slices/loaderSlice";
import Loader from "@components/Loader/Loader";
import { useLocation } from "react-router-dom";
import { MenuIcon } from "@svg"; // Make sure to import MenuIcon
import { RootState } from "@redux/store";
import { useNavigate } from "react-router-dom";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { PlusIcon } from "@svg";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { logout } from "@redux/slices/userSlice";
import {
  ROUTE_LOGIN,
  ROUTE_PROFILE,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_PRACTITIONERS_DETAILS,
  ROUTE_ADMIN_PROFILE,
} from "@routes/Constants";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [pageTitle, setPageTitle] = useState("Dashboard");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  const loader = useSelector(isLoader);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(
    (state: RootState) => state.user_store?.user_info?.user
  );
  const userRole = useSelector(
    (state: RootState) => state.user_store?.user_info?.role
  );
  const userId = user?._id;

  const userName =
    userRole === "CLINICAL"
      ? user?.full_name || "User"
      : `${user?.firstName || ""} ${user?.lastName || ""}`.trim() ||
        `${user?.practice_name || ""}` ||
        "User";

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Update page title based on the current route
  useEffect(() => {
    // Function to get title based on path
    const getTitleFromPath = (path: string) => {
      // Extract the base path (remove any IDs)
      const basePath = path
        .split("/")
        .filter((segment) => !segment.match(/^[0-9a-fA-F]+$/))[1];

      switch (basePath) {
        case "dashboard":
          return "Dashboard";
        case "clients":
          return "Clients";
        case "practitioners":
          return "Practitioners";
        case "caita-chat":
          return "Caita Chat";
        case "vacationmode":
          return "Vacation Mode";
        case "notificationsetting":
          return "Notification Settings";
        case "clinicians":
          return "Clinicians";
        case "profile":
          return "Profile";
<<<<<<< Updated upstream
          case "mood-history":
            return "Mood History";
=======
          case "subscription":
          return "Subscription & Billing";
>>>>>>> Stashed changes
        default:
          return 'Requests';
      }
    };

    setPageTitle(getTitleFromPath(location.pathname));
  }, [location.pathname]);

  // Handle clicking outside dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    if (userRole === "SUPER_ADMIN") {
      if (userId) {
        navigate(`${ROUTE_ADMIN_PROFILE}/${userId}`);
      } else {
        toast.error("User ID not found.");
      }
    } else if (userRole === "CLIENT") {
      if (userId) {
        navigate(`${ROUTE_CLIENTS_DETAILS}/${userId}`);
      } else {
        toast.error("User ID not found.");
      }
    } else if (userRole === "PRACTITIONER") {
      if (userId) {
        navigate(`${ROUTE_PRACTITIONERS_DETAILS}/${userId}`);
      } else {
        toast.error("User ID not found.");
      }
    } else {
      navigate(`${ROUTE_PROFILE}/${userId}`);
    }

    scrollTo(0, 0);
    setIsDropdownOpen(false);
  };

  return (
    <div className={`flex flex-col w-full  bg-[#F6F6F6] min-h-screen`}>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full transition-all transform z-30 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 ${isSidebarOpen ? "md:w-[260px]" : "md:w-0"}`}
      >
        <SideBar toggleSidebar={toggleSidebar} />
      </div>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 md:hidden z-20"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content area */}
      <div
        className={`flex-1 transition-all ${
          isSidebarOpen ? "md:ml-[250px]" : "md:ml-0"
        }`}
      >
        {/* Unified header */}
        <div className="p-4 border-b border-gray-200 bg-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              {!isSidebarOpen && (
                <button className="p-1 mr-2" onClick={toggleSidebar}>
                  <MenuIcon />
                </button>
              )}

              <h1 className="text-[14px] font-bold text-[#6a6c6ee1]">
                {pageTitle}
              </h1>
            </div>

            <div className="flex items-center">
              {location.pathname === "/caita-chat" && (
                <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-lg bg-gradient-to-r from-[#EDE7F6] to-[#FCE4EC] mr-2 sm:mr-4 md:mr-16 w-auto sm:w-[170px] md:w-[201px] h-[36px] sm:h-[44px]">
                  <PlusIcon />
                  <p className="text-[#B22222] text-xs sm:text-sm md:text-[14px] font-medium cursor-pointer whitespace-nowrap">
                    Emergency Contact
                  </p>
                </div>
              )}

              <div className="relative" ref={dropdownRef}>
                <div
                  className="flex items-center gap-1 sm:gap-2 cursor-pointer"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                >
                  <img
                    src={user?.profilePicture || ProfileImage}
                    alt="Profile"
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      const img = e.currentTarget;
                      img.onerror = null;
                      img.src = ProfileImage;
                    }}
                  />
                  <p className="text-[#6a6c6ee1] text-xs sm:text-sm max-w-[80px] sm:max-w-none truncate">
                    {userName}
                  </p>
                </div>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-36 sm:w-40 bg-white rounded-md shadow-lg py-2 z-10">
                    <button
                      className="block w-full text-left px-4 py-2 text-xs sm:text-sm text-gray-900 hover:bg-[#E6FAF6] cursor-pointer"
                      onClick={handleProfileClick}
                    >
                      My Profile
                    </button>

                    <button
                      onClick={() => {
                        dispatch(logout());
                        toast?.success("Logout Successfully!");
                        navigate(ROUTE_LOGIN);
                      }}
                      className="block w-full text-left px-4 py-2 text-xs sm:text-sm text-gray-900 hover:bg-[#E6FAF6] cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="p-4">
          {loader && <Loader />}
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
