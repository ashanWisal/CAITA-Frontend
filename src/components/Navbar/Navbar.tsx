
import { Button } from "@components/common";
import CAITA_logo from "@assets/Images/CAITA_logo.svg";
import { useNavigate, useLocation } from "react-router";
import { ROUTE_HOME, ROUTE_FEATURES, ROUTE_ABOUT, ROUTE_CONTACT_US, ROUTE_WHY_CAITA } from "../../routes/Constants";
import { Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (route:any) => location.pathname === route;

  return (
    <div className="mb-20">
      <div className="flex items-center justify-between px-20 py-4 fixed top-0 left-0 right-0 shadow-lg bg-white z-50">
        <div>
          <img
            src={CAITA_logo}
            alt="CAITA Logo"
            className="h-10 cursor-pointer"
            onClick={() => navigate(ROUTE_HOME)}
          />
          <p className="text-center text-[#111827] font-normal">by thinkaita llc</p>
        </div>

        <ul className="flex space-x-6 text-[#111827] font-medium">
          <li
            className={`cursor-pointer ${isActive(ROUTE_HOME) ? "text-[#3C2998] font-bold border-b-2 border-[#1E3A8A]" : ""}`}
            onClick={() => {
              navigate(ROUTE_HOME);
              scrollTo(0, 0);
            }}
          >
            Home
          </li>
          <li
            className={`cursor-pointer ${isActive(ROUTE_ABOUT) ? "text-[#1E3A8A] font-bold border-b-2 border-[#1E3A8A]" : ""}`}
            onClick={() => {
              navigate(ROUTE_ABOUT);
              scrollTo(0, 0);
            }}
          >
            About ThinkAITA
          </li>
          <li
            className={`cursor-pointer ${isActive(ROUTE_WHY_CAITA) ? "text-[#1E3A8A] font-bold border-b-2 border-[#1E3A8A]" : ""}`}
            onClick={() => {
              navigate(ROUTE_WHY_CAITA);
              scrollTo(0, 0);
            }}
          >
            Why CAITA
          </li>
          <li
            className={`cursor-pointer ${isActive(ROUTE_FEATURES) ? "text-[#1E3A8A] font-bold border-b-2 border-[#1E3A8A]" : ""}`}
            onClick={() => {
              navigate(ROUTE_FEATURES);
              scrollTo(0, 0);
            }}
          >
            Features
          </li>
          <li
            className={`cursor-pointer ${isActive(ROUTE_CONTACT_US) ? "text-[#1E3A8A] font-bold border-b-2 border-[#1E3A8A]" : ""}`}
            onClick={() => {
              navigate(ROUTE_CONTACT_US);
              scrollTo(0, 0);
            }}
          >
            Contact Us
          </li>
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
      </div>
    </div>
  );
};

export default Navbar;
