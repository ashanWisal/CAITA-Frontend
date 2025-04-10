import { useFormik } from "formik";
import { Button, Input, Select } from "@components/common";
import { AddClientIcon } from "@svg";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";
import { CreateClientDto, ClientValidationSchema } from "@dto/Client.dto";
import { toast } from "react-toastify";
import { ClientDataProps } from "@data/data";
import FileApi from "@api/fileApi";
import { ClientApi } from "@api/clientApi";
import { string } from "yup";
interface AddNewClientModelProps {
  isOpen: boolean;
  heading: string;
  text?: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  clientData?: ClientDataProps | null; // Add this line
  handleFileChange?: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => Promise<void>;
  onClose: () => void;
  onSuccess: () => void;
}

const AddNewClientModel = ({
  isOpen,
  onClose,
  heading,
  edit,
  onSuccess,
}: AddNewClientModelProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const clientApi = new ClientApi();
  const fileApi = new FileApi();

  const formik = useFormik<CreateClientDto>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      dob: "",
      gender: "male", // Default value
      password: "",
      confirmPassword: "",
      profilePicture: null,
    },
    validationSchema: ClientValidationSchema,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);
        setServerError(null);

        // Log the values being sent
        console.log("Submitting form with values:", values);
        if (values.profilePicture) {
          const formData = new FormData();
          formData.append("file", values.profilePicture);
          const result = await fileApi.UploadFile(formData);
          values.profilePicture = result.url;
        }
        await clientApi.createClient(values);
        toast.success("Client created successfully!");
        if (onSuccess) onSuccess();
        onClose();
      } catch (error: any) {
        console.error("Error creating client:", error);

        // Extract the error message from the server response if available
        const errorMessage =
          error.response?.data?.message ||
          (Array.isArray(error.response?.data?.errors)
            ? error.response?.data?.errors.join(", ")
            : "Failed to create client");

        setServerError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      // Set the file in formik
      formik.setFieldValue("profilePicture", file);

      // Create a preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <form onSubmit={formik.handleSubmit}>
        <div
          className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
            <h2 className="font-semibold !text-lg">
              {edit ? "Update" : "Add New Client"} {heading}
            </h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
                onClick={onClose}
                className="cursor-pointer text-gray-400 hover:text-gray-500"
                size={18}
              />
            </span>
          </div>

          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {serverError}
            </div>
          )}

          <div className="flex flex-col items-center mt-5">
            <label htmlFor="file-upload" className="cursor-pointer relative">
              {imagePreview ? (
                <img
                  src={imagePreview || ProfileImage}
                  alt="Selected preview"
                  className=""
                />
              ) : (
                <AddClientIcon />
              )}
            </label>

            <Input
              type="file"
              id="file-upload"
              className="hidden"
              wrapperClass="!border-0"
              onChange={handleFileChange}
              name="profilePicture"
              accept="image/*"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 my-5">
            <Input
              labelText="First Name"
              labelClass="block text-sm font-medium text-gray-700"
              name="firstName"
              type="text"
              placeholder="Enter First Name"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.firstName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.firstName && formik.errors.firstName
                  ? formik.errors.firstName
                  : undefined
              }
              required
            />

            <Input
              labelText="Last Name"
              labelClass="block text-sm font-medium text-gray-700"
              name="lastName"
              type="text"
              placeholder="Enter Last Name"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.lastName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.lastName && formik.errors.lastName
                  ? formik.errors.lastName
                  : undefined
              }
              required
            />

            <Input
              labelText="Email"
              labelClass="block text-sm font-medium text-gray-700"
              name="email"
              type="email"
              placeholder="Enter Email"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.email && formik.errors.email
                  ? formik.errors.email
                  : undefined
              }
              required
            />

            <Input
              labelText="Phone Number"
              labelClass="block text-sm font-medium text-gray-700"
              name="phoneNumber"
              type="tel"
              placeholder="Enter Phone Number"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.phoneNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.phoneNumber && formik.errors.phoneNumber
                  ? formik.errors.phoneNumber
                  : undefined
              }
              required
            />

            <Input
              labelText="Date of Birth"
              labelClass="block text-sm font-medium text-gray-700"
              name="dob"
              type="date"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.dob}
              onChange={formik.handleChange}
              error={
                formik.touched.dob && formik.errors.dob
                  ? formik.errors.dob
                  : undefined
              }
              required
            />

            <div>
              <Select
                name="gender"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="Gender"
                value={formik.values.gender}
                onChange={formik.handleChange}
                error={
                  formik.touched.gender && formik.errors.gender
                    ? formik.errors.gender
                    : undefined
                }
                options={[
                  { value: "", label: "Select Gender" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
                required
              />
            </div>

            <Input
              labelText="Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="password"
              type="password"
              placeholder="Enter Password"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.password && formik.errors.password
                  ? formik.errors.password
                  : undefined
              }
              required
            />

            <Input
              labelText="Confirm Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="block w-full p-2 rounded-md border-gray-300"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmPassword && formik.errors.confirmPassword
                  ? formik.errors.confirmPassword
                  : undefined
              }
              required
            />
          </div>

          <div className="flex space-x-2">
            <Button
              type="submit"
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Processing..."
                : edit
                ? "Update Client"
                : "Add Client"}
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
    </div>
  );
};

export default AddNewClientModel;
