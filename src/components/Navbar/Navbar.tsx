import { useState } from "react";
import { Button } from "@components/common";
import CAITA_logo from "@assets/Images/CAITA_logo.svg";
import { useNavigate, useLocation } from "react-router";
import {
  ROUTE_HOME,
  ROUTE_FEATURES,
  ROUTE_ABOUT,
  ROUTE_CONTACT_US,
  ROUTE_WHY_CAITA,
} from "../../routes/Constants";
import { Link } from "react-router-dom";
import useCheckMobileScreen from "../../components/hooks/UseCheckMobileScreen";
import { FaBars, FaTimes } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useCheckMobileScreen();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (route: any) => location.pathname === route;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { name: "Home", route: ROUTE_HOME },
    { name: "About ThinkAITA", route: ROUTE_ABOUT },
    { name: "Why CAITA", route: ROUTE_WHY_CAITA },
    { name: "Features", route: ROUTE_FEATURES },
    { name: "Contact Us", route: ROUTE_CONTACT_US },
  ];

  const handleNavigation = (route: string) => {
    navigate(route);
    scrollTo(0, 0);
    if (isMobile) {
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between px-4 md:px-20 py-4 fixed top-0 left-0 right-0 shadow-lg bg-white z-50">
        <div>
          <img
            src={CAITA_logo}
            alt="CAITA Logo"
            className="h-10 cursor-pointer"
            onClick={() => navigate(ROUTE_HOME)}
          />
          <p className="text-center text-[#111827] text-xs md:text-sm font-normal">
            by thinkaita llc
          </p>
        </div>

        {/* Mobile Menu Toggle Button with React Icons */}
        {isMobile && (
          <button
            className="p-2 rounded-md focus:outline-none"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <RxCross2 size={24} color="#111827" />
            ) : (
              <RxHamburgerMenu size={24} color="#111827" />
            )}
          </button>
        )}

        {/* Desktop Navigation */}
        {!isMobile && (
          <>
            <ul className="flex space-x-6 text-[#111827] font-medium">
              {menuItems.map((item) => (
                <li
                  key={item.route}
                  className={`cursor-pointer ${
                    isActive(item.route)
                      ? "text-[#3C2998] font-bold border-b-2 border-[#1E3A8A]"
                      : ""
                  }`}
                  onClick={() => handleNavigation(item.route)}
                >
                  {item.name}
                </li>
              ))}
            </ul>

            <div className="flex space-x-4">
              <Button className="text-[#1E3A8A] text-[16px] font-medium bg-white border-2 border-[#1E3A8A] rounded-[12px] px-5 py-2 cursor-pointer hover w-[114px] h-[50px] hover:bg-[white]">
                <Link
                  to="/Login"
                  className="w-full h-full flex items-center justify-center"
                >
                  Login
                </Link>
              </Button>
              <Button className="text-[16px] font-medium bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white border-2 border-[#1E3A8A] rounded-[12px] px-5 py-2 cursor-pointer">
                <Link
                  to="/signup"
                  className="w-full h-full flex items-center justify-center"
                >
                  SignUp
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobile && (
        <div
          className={`fixed left-0 right-0 bg-white z-40 shadow-md transition-all duration-300 ${
            isMenuOpen
              ? "top-[72px] max-h-screen opacity-100"
              : "top-[72px] max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <ul className="flex flex-col  p-4">
            {menuItems.map((item) => (
              <li
                key={item.route}
                className={`cursor-pointer p-2 ${
                  isActive(item.route)
                    ? "text-[#3C2998] font-bold border-l-4 border-[#1E3A8A] pl-4"
                    : ""
                }`}
                onClick={() => handleNavigation(item.route)}
              >
                {item.name}
              </li>
            ))}
          </ul>

          <div className="flex flex-col p-4 space-y-3">
            <Button className="text-[#1E3A8A] text-[16px] font-medium bg-white border-2 border-[#1E3A8A] rounded-[12px] px-5 py-2 cursor-pointer hover:bg-[white]">
              <Link
                to="/Login"
                className="w-full h-full flex items-center justify-center"
              >
                Login
              </Link>
            </Button>
            <Button className="text-[16px] font-medium bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white border-2 border-[#1E3A8A] rounded-[12px] px-5 py-2 cursor-pointer">
              <Link
                to="/signup"
                className="w-full h-full flex items-center justify-center"
              >
                SignUp
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
