import React from "react";
import { Footer } from "@components/Footer";
import { Navbar } from "@components/Navbar";
import { useSelector } from "react-redux";
import { isLoader } from "@redux/slices/loaderSlice";
import Loader from "@components/Loader/Loader";

interface LayoutProps {
  children?: React.ReactNode;
}

const BaseLayout: React.FC<LayoutProps> = ({ children }) => {
  const loader = useSelector(isLoader);


  return (
    <div className="flex flex-col min-h-screen w-full">
       <Navbar />
      <div className="w-full">
        {loader && <Loader />}
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default BaseLayout;
