import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { RootState } from "@redux/store";
import { logout } from "@redux/slices/userSlice";

import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { PlusIcon } from "@svg";

import {
  ROUTE_LOGIN,
  ROUTE_PROFILE,
  ROUTE_CLIENTS_DETAILS,
  ROUTE_PRACTITIONERS_DETAILS,
} from "@routes/Constants";

interface HeaderProps {
  isSearchBar?: boolean;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ isSearchBar, title }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const user = useSelector((state: RootState) => state.user_store?.user_info?.user);
  const userRole = useSelector((state: RootState) => state.user_store?.user_info?.role);  
  const userId = user?._id;

  const userName =
    userRole === "CLINICAL"
      ? user?.full_name || "User"
      : `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || `${user?.practice_name || ""}` || "User";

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
  };

  return (
    <div className="mt-3">
      <div className="flex justify-between items-center w-full">
        <div>
          <h1 className="text-[14px] font-bold text-[#6a6c6ee1]">{title}</h1>
        </div>

        {isSearchBar && <BaseSearchBar placeholder="Search..." />}

        <div className="flex justify-end">
          {location.pathname === "/caita-chat" && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#EDE7F6] to-[#FCE4EC] mr-16 w-[201px] h-[44px]">
              <PlusIcon />
              <p className="text-[#B22222] text-[14px] font-medium cursor-pointer">
                Emergency Contact
              </p>
            </div>
          )}

          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <img 
                src={user?.profilePicture || ProfileImage} 
                alt="Profile" 
                className="w-8 h-8 rounded-full object-cover"
              />
              <p className="text-[#6a6c6ee1]">{userName}</p>
            </div>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-2 z-10">
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-[#E6FAF6] cursor-pointer"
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
                  className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-[#E6FAF6] cursor-pointer"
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