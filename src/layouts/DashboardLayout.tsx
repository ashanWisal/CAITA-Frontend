import React, { ReactNode, useState } from "react";
import { SideBar } from "@components/SideBar";
import { MenuIcon } from "@svg";
import { useSelector } from "react-redux";
import { isLoader } from "@redux/slices/loaderSlice";
import Loader from "@components/Loader/Loader";

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const loader = useSelector(isLoader)
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className={`flex flex-col md:flex-row bg-[#F6F6F6] h-screen`}>
      {/* Sidebar */}
      <div
        className={`fixed top-0  left-0 h-full transition-all transform z-30 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 ${isSidebarOpen ? "md:w-[260px]" : "md:w-0"}`}
      >
        <SideBar toggleSidebar={toggleSidebar} />
      </div>

      {/* Overlay when sidebar is open (for mobile view) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 md:hidden z-20"
          onClick={toggleSidebar}
        />
      )}

      {/* Main content area */}
      <div
        className={`flex-1 transition-all ${
          isSidebarOpen ? "md:ml-[260px]" : "md:ml-0"
        }`}
      >
        {/* Mobile menu button */}
        {!isSidebarOpen && (
          <button className="pt-2 pl-2" onClick={toggleSidebar}>
            <MenuIcon />
          </button>
        )}

        {/* Content */}
        <div className="">
        {loader && <Loader />}
          {children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
