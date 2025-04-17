import React from "react";
import { Footer } from "@components/Footer";
import { Navbar } from "@components/Navbar";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { isLoader } from "@redux/slices/loaderSlice";
import Loader from "@components/Loader/Loader";

interface LayoutProps {
  children?: React.ReactNode;
}

const BaseLayout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const loader = useSelector(isLoader);
  const hideLayout =
    location.pathname === "/Login" || location.pathname === "/signup";

  return (
    <div className="flex flex-col min-h-screen w-full">
      {!hideLayout && <Navbar />}
      <div className="w-full">
        {loader && <Loader />}
        {children}
      </div>
      {!hideLayout && <Footer />}
    </div>
  );
};

export default BaseLayout;
