import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import React, { useState } from "react";
import LicenseLargeImg from "@assets/Images/LicenseLargeImg.png";
import ChangePasswordModal from "./ChangePasswordModal";

interface AddNPractitionerModelProps {
  isOpen: boolean;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;

  onClose: () => void;
}

const LicenseDetailsModal = ({
  isOpen,
  onClose,
  heading,
  edit,
}: AddNPractitionerModelProps) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };
  const [clinicianInformation, setClinicianInformation] = useState(false);

  const BaseAssignModel = () => {
    setClinicianInformation(!clinicianInformation);
  };
 
  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-[60]"
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      <div
        className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
        onClick={handleModalClick}
      >
        <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
          <h2 className="font-medium text-[#071437] !text-sm">
            {edit ? "Update" : "Edit License Details"} {heading}
          </h2>
          <button
            type="button"
            className="focus:outline-none"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close"
          >
            <FaTimes
              className="cursor-pointer text-gray-400 hover:text-gray-500"
              size={18}
            />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4 my-5">
            <div>
              <Select
                name="stateOfLicensure"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="State of Licensure"
                options={[
                  { value: "", label: "Select State" },
                  { value: "new-york", label: "New York" },
                  { value: "los-angeles", label: "Los Angeles" },
                  { value: "chicago", label: "Chicago" },
                ]}
                required
              />
            </div>

            <Input
              labelText="License Number"
              labelClass="block text-sm font-medium text-gray-700"
              name="practiceStreetAddress"
              type="text"
              placeholder="Enter License Number"
              className="block w-full p-2 rounded-md border-gray-300"
              required
            />
            <div>
              <Select
                name="License Type"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="License Type"
                options={[
                  { value: "", label: "Enter Lincense" },
                  { value: "new-york", label: "cdd-12" },
                  { value: "los-angeles", label: "cqm-231" },
                  { value: "chicago", label: "omm-233" },
                ]}
                required
              />
            </div>

            <div></div>
            <p className="text-[#111827] text-[16px] font-medium l">
              Supervisor Information
            </p>
            <div></div>

            <div>
              <Input
                labelText="Supervisor's Name"
                labelClass="block text-sm font-medium text-gray-700"
                name="enterSupervisor'sName"
                type="text"
                placeholder="Enter Supervisor's Name"
                className="block w-full p-2 rounded-md border-gray-300"
                required
              />
            </div>
            <div>
              <Select
                name="Supervisor's License Number"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="State"
                options={[
                  { value: "", label: "Enter Supervisor's License Number" },
                  { value: "california", label: "C2233" },
                  { value: "texas", label: "p332" },
                  { value: "florida", label: "F-3222" },
                ]}
                required
              />
            </div>
            <div>
              <Select
                name="StateofSupervisor'sActiveLicense"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="State"
                options={[
                  { value: "", label: "Select State" },
                  { value: "california", label: "C2233" },
                  { value: "texas", label: "p332" },
                  { value: "florida", label: "F-3222" },
                ]}
                required
              />
            </div>

            <Input
              labelText="Supervisor's Email Address"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmPassword"
              type="password"
              placeholder="Enter Email Address"
              className="block w-full p-2 rounded-md border-gray-300"
              required
            />
          </div>
          <p className="text-[#111827] text-[16px] font-medium mb-4">
            For faster verification, Upload License Image
          </p>
          <img src={LicenseLargeImg} alt="LicenseLargImg" />

          <div className="flex space-x-2 justify-end h-[46px]">
            <Button
              type="submit"
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
              onClick={BaseAssignModel}
            >
              Update Changes
            </Button>
          </div>
        </form>
      </div>

      {clinicianInformation && (
       <ChangePasswordModal
          isOpen={clinicianInformation}
          onClose={BaseAssignModel}
          heading={""}
        />
      )}
    </div>
  );
};

export default LicenseDetailsModal;
