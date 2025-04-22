import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { RootState } from "@redux/store";
import { logout } from "@redux/slices/userSlice";

import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { PlusIcon, MenuIcon } from "@svg";

import {
  ROUTE_LOGIN,
  ROUTE_PROFILE,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_PRACTITIONERS_DETAILS,
} from "@routes/Constants";

interface HeaderProps {
  isSearchBar?: boolean;
  title: string;
  toggleSidebar?: () => void;
  isSidebarOpen?: boolean;
}

const Header: React.FC<HeaderProps> = ({ isSearchBar, title, toggleSidebar, isSidebarOpen }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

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
      : `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || `${user?.practice_name || ""}` || "User";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    if (userRole === "CLIENT") {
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
    <div className="mt-2 sm:mt-3">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full gap-3 sm:gap-0">
        <div className="w-full flex flex-col">
          <div className="flex items-center gap-2">
            {toggleSidebar && (
              <button className="p-1" onClick={toggleSidebar}>
                <MenuIcon />
              </button>
            )}
            <h1 className="text-lg font-semibold text-primary">{title}</h1>
          </div>
        </div>

        {/* Search bar - responsive width */}
        {isSearchBar && (
          <div className="w-full sm:w-auto order-3 sm:order-2 mt-3 sm:mt-0">
            <BaseSearchBar placeholder="Search..." />
          </div>
        )}

        <div className="flex justify-between sm:justify-end w-full sm:w-auto order-2 sm:order-3">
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
  );
};

export default Header;