import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { useFormik } from "formik";
import { ClinicianDto } from "@dto/Clinician.dto";
import { useState, useEffect } from "react";
import { statesAndCities } from "@data/data";

interface AddNPractitionerModelProps {
  isOpen: number;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  onClose: (val: number) => void;
}

const ClinicianModal = ({
  isOpen,
  onClose,
  heading,
  edit,
}: AddNPractitionerModelProps) => {
  const [licenseDetailsModal, setLicenseDetailsModal] = useState(false);
  const [availableCities, setAvailableCities] = useState<
    { value: string; label: string }[]
  >([]);

  // Create an array of state options for the select dropdown
  const stateOptions = [
    { value: "", label: "Select State" },
    ...Object.keys(statesAndCities).map((state) => ({
      value: state,
      label: state.charAt(0).toUpperCase() + state.slice(1).replace(/-/g, " "),
    })),
  ];

  const formik = useFormik({
    initialValues: new ClinicianDto(),
    validationSchema: ClinicianDto.yupSchema(),
    onSubmit: (values, { resetForm }) => {
      console.log("Form submitted with values:", values);

      setLicenseDetailsModal(true);

      resetForm();
      onClose(2);
    },
  });

  // Update available cities when state selection changes
  useEffect(() => {
    const selectedState = formik.values.state;
    if (selectedState && statesAndCities[selectedState]) {
      setAvailableCities([
        { value: "", label: "Select City" },
        ...statesAndCities[selectedState],
      ]);

      // Reset city selection when state changes
      formik.setFieldValue("city", "");
    } else {
      setAvailableCities([{ value: "", label: "Select City" }]);
    }
  }, [formik.values.state]);

  if (isOpen !== 1) return null;

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <>
      {!licenseDetailsModal && (
        <div
          className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
          onClick={() => onClose(2)}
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
                onClick={() => onClose(0)}
              >
                <FaTimes
                  className="cursor-pointer text-gray-400 hover:text-gray-500"
                  size={18}
                />
              </button>
            </div>

            <form onSubmit={formik.handleSubmit}>
              <div className="grid grid-cols-2 gap-4 my-5">
                <Input
                  labelText="Full Name"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="fullName"
                  type="text"
                  placeholder="Enter Full Name"
                  className="block w-full p-2 rounded-md border-gray-300 text-[#111B31]"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Practice Name"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practiceName"
                  type="text"
                  placeholder="Practice Name"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Email"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="email"
                  type="email"
                  placeholder="Enter Email"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Phone Number"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="phoneNumber"
                  type="tel"
                  placeholder="Phone Number"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Practice Street Address"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practiceStreetAddress"
                  type="text"
                  placeholder="Enter Practice Street Address"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Zip Code"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="zipCode"
                  type="text"
                  placeholder="000000"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                />
                <div>
                  <Select
                    name="state"
                    className="block w-full p-2 rounded-md border-gray-300"
                    labelText="State"
                    options={stateOptions}
                    formik={formik}
                    required
                  />
                </div>
                <div>
                  <Select
                    name="city"
                    className="block w-full p-2 rounded-md border-gray-300"
                    labelText="City"
                    options={availableCities}
                    formik={formik}
                    required
                    disabled={!formik.values.state}
                  />
                </div>

                {/* <Input
                  labelText="Zip Code"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="zipCode"
                  type="text"
                  placeholder="000000"
                  className="block w-full p-2 rounded-md border-gray-300"
                  formik={formik}
                  required
                /> */}
              </div>

              <div className="flex space-x-2 justify-end h-[46px]">
                <Button
                  type="submit"
                  className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
                >
                  {edit ? "Update Changes" : "Save Changes"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ClinicianModal;
