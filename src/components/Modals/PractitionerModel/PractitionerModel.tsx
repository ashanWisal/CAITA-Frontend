import { useFormik } from "formik";
import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { PractitionerDto } from "@dto/Practitioner.dto";
import { toast } from "react-toastify";
import PractitionerApi from "../../../api/practitonerApi";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";

interface AddNPractitionerModelProps {
  isOpen: boolean;
  heading: string;
  text?: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  initialValues?: Partial<PractitionerDto>;
  onSubmit: (values: PractitionerDto) => void;
  onClose: () => void;
}

const PractitionerModel = ({
  isOpen,
  onClose,
  heading,
  edit = false,
  initialValues,
  onSubmit,
}: AddNPractitionerModelProps) => {
  if (!isOpen) return null;

  const defaultValues: PractitionerDto = {
    practice_name: "",
    email: "",
    phone_number: "",
    practice_street_address: "",
    city: "",
    state: "",
    zip_code: "",
    password: "",
    profile_picture: "",
  };

  const practitionerApi = new PractitionerApi();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleAddPractitioner = async (values: PractitionerDto) => {
    try {
      values.phone_number = values.phone_number?.toString();
      values.confirmPassword;

      if (values.confirmPassword) {
        delete values.confirmPassword;
      }

      setIsSubmitted(true);

      const response = await practitionerApi?.PractitionerData(values);
      toast.success("Practitioner added successfully!");
    } catch (error) {}
  };

  const formik = useFormik({
    initialValues: initialValues || defaultValues,
    validationSchema: PractitionerDto.yupSchema(),
    onSubmit: (values) => {
      handleAddPractitioner(values);
      formik.resetForm();
    },
  });

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      {!isSubmitted ? (
        <form onSubmit={formik.handleSubmit}>
          <div
            className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
            onClick={(e) => e?.stopPropagation()}
          >
            <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
              <h2 className="font-semibold !text-lg">
                {edit ? "Update" : "Add New Practitioner"} {heading}
              </h2>
              <span className="cursor-pointer" onClick={onClose}>
                <FaTimes
                  onClick={onClose}
                  className="cursor-pointer text-gray-400 hover:text-gray-500"
                  size={18}
                />
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 my-5">
              <div>
                <Input
                  labelText="Practitioner Name"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practice_name"
                  type="text"
                  placeholder="Enter Practitioner Name"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.practice_name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.practice_name && formik.errors.practice_name ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.practice_name}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Email"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="email"
                  type="email"
                  placeholder="Enter Email"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.email}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Phone Number"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="phone_number"
                  type="string"
                  placeholder="+61"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.phone_number}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.phone_number && formik.errors.phone_number ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.phone_number}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Profile Picture"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="profile_picture"
                  type="file"
                  placeholder="Enter Profile Picture URL"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.profile_picture}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.profile_picture &&
                formik.errors.profile_picture ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.profile_picture}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Practice Street Address"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="practice_street_address"
                  type="text"
                  placeholder="Enter Practice Street Address"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.practice_street_address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.practice_street_address &&
                formik.errors.practice_street_address ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.practice_street_address}
                  </div>
                ) : null}
              </div>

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
                  value={formik.values.city}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.city && formik.errors.city ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.city}
                  </div>
                ) : null}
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
                  value={formik.values.state}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.state && formik.errors.state ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.state}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Zip Code"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="zip_code"
                  type="text"
                  placeholder="000000"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.zip_code}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.zip_code && formik.errors.zip_code ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.zip_code}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Password"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="password"
                  type="password"
                  placeholder="Enter Password"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password ? (
                  <div className="text-red-500 text-xs mt-1">
                    {formik.errors.password}
                  </div>
                ) : null}
              </div>

              <div>
                <Input
                  labelText="Confirm Password"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className="block w-full p-2 rounded-md border-gray-300"
                  required
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </div>
            </div>

            <div className="flex space-x-2">
              <Button
                type="submit"
                className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
              >
                {edit ? "Update" : "Add"} Practitioner
              </Button>
              <Button
                type="button"
                className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
                onClick={onClose}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      ) : (
        ""
      )}
    </div>
  );
};

export default PractitionerModel;
