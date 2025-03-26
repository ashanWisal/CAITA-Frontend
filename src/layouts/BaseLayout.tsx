import React from "react";
import { Footer } from "@components/Footer";
import { Navbar } from "@components/Navbar";
import { useLocation } from "react-router-dom";

interface LayoutProps {
  children?: React.ReactNode;
}

const BaseLayout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const hideLayout = location.pathname === "/Login" || location.pathname === "/signup";

  return (
    <div className="flex flex-col min-h-screen w-full">
      {!hideLayout && <Navbar />}
      <div className="w-full">{children}</div>
      {!hideLayout && <Footer />}
    </div>
  );
};

export default BaseLayout;
