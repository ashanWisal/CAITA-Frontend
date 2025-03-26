// import { FormikProps } from 'formik';

import { Button, Input, Select } from "@components/common";
import { AddClientIcon } from "@svg";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { FaTimes } from "react-icons/fa";

interface AddNewCLientModelProps {
  isOpen: boolean;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  handleFileChange?: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => Promise<void>;

  onClose: () => void;
}

const AddNewCLientModel = ({
  isOpen,
  onClose,
  heading,
  handleFileChange,
   imagePreview,
   edit
}: AddNewCLientModelProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <form>
        <div
          className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
            <h2 className="font-semibold !text-lg">{ edit ? "Update":"Add New Client"}  {heading}</h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
            onClick={onClose}
            className="cursor-pointer text-gray-400 hover:text-gray-500"
            size={18}
          />
            </span>
          
          </div>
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
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />

             <Input
              labelText="Last Name"
              labelClass="block text-sm font-medium text-gray-700"
              name="lastName"
              type="text"
              placeholder="Enter Last Name"
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />

             <Input
              labelText="Email"
              labelClass="block text-sm font-medium text-gray-700"
              name="email"
              type="email"
              placeholder="Enter Email"
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />

             <Input
              labelText="Phone Number"
              labelClass="block text-sm font-medium text-gray-700"
              name="phoneNumber"
              type="tel"
              placeholder="Enter Phone Number"
              className="block w-full p-2 rounded-md border-gray-300"
              required
            />

             <Input
              labelText="Date of Birth"
              labelClass="block text-sm font-medium text-gray-700"
              name="dob"
              type="date"
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />

             <div>
              <Select
                name="gender"
                className="block w-full p-2 rounded-md  border-gray-300"
                labelText="Gender"
                options={[
                  { value: "", label: "Select Gender" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
                required
              />
            </div>

            {/* Password */}
            <Input
              labelText="Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="password"
              type="password"
              placeholder="Enter Password"
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />

            {/* Confirm Password */}
            <Input
              labelText="Confirm Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="block w-full p-2 rounded-md  border-gray-300"
              required
            />
          </div>

          <div className="flex  space-x-2">
            <Button className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]">
              Add Client
            </Button>
            <Button className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
            onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddNewCLientModel;
