import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import React from "react";

import LicenseLargeImg from "@assets/Images/LicenseLargeImg.png";

import { useFormik } from "formik";
import { LicenseDetailsDto } from "@dto/LicenseDetails.dto";

interface AddNPractitionerModelProps {
  isOpen: number;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  onClose: (val: number) => void;
}

const LicenseDetailsModal = ({
  isOpen,
  onClose,
  heading,
  edit,
}: AddNPractitionerModelProps) => {
  const formik = useFormik({
    initialValues: new LicenseDetailsDto(),
    validationSchema: LicenseDetailsDto.yupSchema(),
    onSubmit: (values, { resetForm }) => {
      console.log("Form submitted with values:", values);
      onClose(3);
      resetForm();
    },
  });

  if (!isOpen) return null;

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-[60] "
      onClick={(e) => {
        e.stopPropagation();
       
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
              onClose(0);
            }}
            aria-label="Close"
          >
            <FaTimes
              className="cursor-pointer text-gray-400 hover:text-gray-500"
              size={18}
            />
          </button>
        </div>

        <form onSubmit={formik.handleSubmit}>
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
                formik={formik}
                required
              />
            </div>

            <Input
              labelText="License Number"
              labelClass="block text-sm font-medium text-gray-700"
              name="licenseNumber"
              type="text"
              placeholder="Enter License Number"
              className="block w-full p-2 rounded-md border-gray-300"
              formik={formik}
              required
            />

            <div>
              <Select
                name="licenseType"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="License Type"
                options={[
                  { value: "", label: "Enter License" },
                  { value: "cdd-12", label: "cdd-12" },
                  { value: "cqm-231", label: "cqm-231" },
                  { value: "omm-233", label: "omm-233" },
                ]}
                formik={formik}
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
                name="supervisorName"
                type="text"
                placeholder="Enter Supervisor's Name"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                required
              />
            </div>

            <div>
              <Select
                name="supervisorLicenseNumber"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="Supervisor's License Number"
                options={[
                  { value: "", label: "Enter Supervisor's License Number" },
                  { value: "C2233", label: "C2233" },
                  { value: "p332", label: "p332" },
                  { value: "F-3222", label: "F-3222" },
                ]}
                formik={formik}
                required
              />
            </div>

            <div>
              <Select
                name="supervisorLicenseState"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="State of Supervisor's Active License"
                options={[
                  { value: "", label: "Select State" },
                  { value: "california", label: "California" },
                  { value: "texas", label: "Texas" },
                  { value: "florida", label: "Florida" },
                ]}
                formik={formik}
                required
              />
            </div>

            <Input
              labelText="Supervisor's Email Address"
              labelClass="block text-sm font-medium text-gray-700"
              name="supervisorEmail"
              type="email"
              placeholder="Enter Email Address"
              className="block w-full p-2 rounded-md border-gray-300"
              formik={formik}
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
            >
              Update Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LicenseDetailsModal;