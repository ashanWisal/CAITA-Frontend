import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import LicenseDetailsModal from "./LicenseDetailsModal";
import { useState } from "react";
import { useNavigate } from "react-router";

interface AddNPractitionerModelProps {
  isOpen: boolean;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;

  onClose: () => void;
}

const ClinicianModal = ({
  isOpen,
  onClose,
  heading,
  edit,
}: AddNPractitionerModelProps) => {
  if (!isOpen) return null;

  const [licenseDetailsModal, setLicenseDetailsModal] = useState(false);
  const navigate = useNavigate();

  const toggleLicenseModal = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setLicenseDetailsModal(!licenseDetailsModal);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <>
      {!licenseDetailsModal && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={onClose}
        >
          <div
            className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
            onClick={handleModalClick}
          >
            <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
              <h2 className="font-medium text-[#071437] !text-sm">
                {edit ? "Update" : "Edit Clinician Information"} {heading}
              </h2>
              <button
                type="button"
                className="focus:outline-none"
                onClick={onClose}
              >
                <FaTimes
                  className="cursor-pointer text-gray-400 hover:text-gray-500"
                  size={18}
                />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4 my-5">
                <Input
                  labelText="Full Name"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="fullName"
                  type="text"
                  placeholder="Enter Full Name"
                  className="block w-full p-2 rounded-md border-gray-300 text-[#111B31]"
                  required
                />

                <Input
                  labelText="Practice Name"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practiceName"
                  type="text"
                  placeholder="Practice Name"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                />

                <Input
                  labelText="Email"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="email"
                  type="email"
                  placeholder="Enter Email"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                />
                <Input
                  labelText="Phone Number"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Phone Number"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                />

                <Input
                  labelText="Practice Street Address"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practiceStreetAddress"
                  type="text"
                  placeholder="Enter Practice Street Address"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                />

                <div>
                  <Select
                    name="city"
                    className="block w-full p-2 rounded-md border-gray-300"
                    labelText="City"
                    options={[
                      { value: "", label: "Select City" },
                      { value: "new-york", label: "New York" },
                      { value: "los-angeles", label: "Los Angeles" },
                      { value: "chicago", label: "Chicago" },
                    ]}
                    required
                  />
                </div>

                <div>
                  <Select
                    name="state"
                    className="block w-full p-2 rounded-md border-gray-300"
                    labelText="State"
                    options={[
                      { value: "", label: "Select State" },
                      { value: "california", label: "California" },
                      { value: "texas", label: "Texas" },
                      { value: "florida", label: "Florida" },
                    ]}
                    required
                  />
                </div>

                <Input
                  labelText="Zip Code"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="zipCode"
                  type="text"
                  placeholder="000000"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                />
              </div>

              <div className="flex space-x-2 justify-end h-[46px]">
                <Button
                  type="button"
                  className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
                  onClick={toggleLicenseModal}
                >
                  Update Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {licenseDetailsModal && (
        <LicenseDetailsModal
          isOpen={licenseDetailsModal}
          onClose={toggleLicenseModal}
          heading={""}
          text={""}
        />
      )}
    </>
  );
};

export default ClinicianModal;
