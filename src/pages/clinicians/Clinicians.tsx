import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { Header } from "@components/Header";
import { PractitionerDummyData } from "@data/data";
import React, { useState } from "react";
import { DataListing } from "@pages/clinicians/components/DataListing";
import { useNavigate } from "react-router";
import { BaseDataTable } from "@components/BaseDataTable";
import Flatpickr from "react-flatpickr";
import "flatpickr/dist/themes/airbnb.css";
import { CalenderRangeIcon } from "@svg";

const Clinicians = () => {
  const [activeTab, setActiveTab] = useState<"all" | "active" | "inactive">(
    "all"
  );
  const navigate = useNavigate();

  const tabs: { key: "all" | "active" | "inactive"; label: string }[] = [
    { key: "all", label: "All Clinicians" },
    { key: "active", label: "Active" },
    { key: "inactive", label: "Inactive" },
  ];

  return (
    <>
   <div className="bg-white shadow-md py-2 md:py-4 px-4 md:px-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6">
        <div className="flex flex-wrap gap-3 md:gap-6">
          {tabs.map(({ key, label }) => (
            <div
              key={key}
              className="relative"
              onClick={() => setActiveTab(key)}
            >
              <span
                className={`${
                  activeTab === key
                    ? "bg-gradient-to-r from-[#3C2998] to-[#A11D43] text-transparent bg-clip-text text-lg md:text-xl cursor-pointer font-medium"
                    : "text-[#474747] text-sm md:text-base cursor-pointer"
                }`}
              >
                {label}
              </span>
              {activeTab === key && (
                <div className="absolute bottom-[-10px] left-0 right-0 h-[3px] bg-gradient-to-r from-[#3C2998] to-[#A11D43] rounded-full mt-1"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white shadow-md p-4 md:p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6 my-4 md:my-6">
        <div className="mb-3 flex flex-col md:flex-row gap-4 md:gap-8">
          <div className="w-full md:w-1/2 flex items-center">
            <BaseSearchBar placeholder="Search...." />
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2 border border-[#E4E8EE] rounded-[8px] p-3 w-full sm:w-auto">
              <select
                name="option"
                className="font-weight-400 text-[14px] text-[#78829D] w-full"
              >
                <option value="all">Select Plan</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex items-center gap-3 border border-[#E4E8EE] rounded-[8px] p-3 text-[#78829D] text-sm pr-8 w-full sm:w-auto">
              <Flatpickr
                options={{ mode: "range", dateFormat: "m/d/Y" }}
                render={({ defaultValue, value, ...props }, ref) => {
                  return (
                    <input
                      {...props}
                      ref={ref}
                      className="focus:outline-none text-xs text-[#78829D] placeholder:text-xs w-full sm:w-[170px]"
                      placeholder="mm/dd/yyyy - mm/dd/yyyy"
                    />
                  );
                }}
              />
              <CalenderRangeIcon />
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <BaseDataTable
            customStyles={{
              headRow: {
                style: {
                  background: "#FCFCFC",
                  color: "#4B5675",
                  fontSize: "13px", // Increased from 11px
                  fontWeight: "600", // Bolder
                  minHeight: "36px", // Slightly taller
                },
              },
              headCells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "6px 8px", // Slightly more padding for better spacing
                },
              },
              cells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "4px 6px",
                  color: "#4B5675",
                  fontSize: "11px",
                },
              },
              rows: {
                style: {
                  minHeight: "32px",
                  "&:hover": { backgroundColor: "#f9fafb" },
                },
              },
              pagination: {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "4px",
                },
              },
            }}
            columns={DataListing({ navigate })}
            data={PractitionerDummyData}
            pagination
          />
        </div>
      </div>
    </>
  );
};

export default Clinicians;
