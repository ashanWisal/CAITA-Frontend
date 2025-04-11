import React, { useState } from "react";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { useLocation, useNavigate } from "react-router";
import { ROUTE_LOGIN, ROUTE_PROFILE } from "@routes/Constants";
import { PlusIcon } from "@svg";
import { patch } from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "@redux/slices/userSlice";
import { toast } from "react-toastify";

interface HeaderProps {
  isSearchBar?: boolean;
  title: string;
}

const Header: React.FC<HeaderProps> = ({ isSearchBar, title }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

   const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation();

  return (
    <div className="mt-3">
      <div className="flex justify-between items-center w-full">
        <div>
          <h1 className="text-[14px]font-bold text-[#6a6c6ee1]">{title}</h1>
        </div>
        {isSearchBar && <BaseSearchBar placeholder="Search..." />}

        <div className="flex justify-end">
          {location.pathname === "/caita-chat" && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#EDE7F6] to-[#FCE4EC] mr-16 w-[201px] h-[44px]">
              <PlusIcon />
              <p className="text-[#B22222] text-[14px] font-medium">
                Emergency Contact
              </p>
            </div>
          )}

          <div className="">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <img src={ProfileImage} />
              <p className="text-[#6a6c6ee1]">ByeWind</p>
            </div>

            <div className="relative"></div>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-2 z-10">
                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-900 hover:bg-[#E6FAF6] cursor-pointer"
                  onClick={() => {
                    navigate(ROUTE_PROFILE);
                    scrollTo(0, 0);
                  }}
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
