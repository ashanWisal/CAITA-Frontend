
// import { FormikProps } from 'formik';

import { Button, Input, Select } from "@components/common";
  import { FaTimes } from "react-icons/fa";

interface AddNPractitionerModelProps {
  isOpen: boolean;
  heading: string;
  text: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  
  onClose: () => void;
}

const PractitionerModel = ({
  isOpen,
  onClose,
  heading,
 
   edit
}: AddNPractitionerModelProps) => {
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
      <h2 className="font-semibold !text-lg">{edit ? "Update" : "Add New Practitioner"} {heading}</h2>
      <span className="cursor-pointer" onClick={onClose}>
        <FaTimes
          onClick={onClose}
          className="cursor-pointer text-gray-400 hover:text-gray-500"
          size={18}
        />
      </span>
    </div>

    <div className="grid grid-cols-2 gap-4 my-5">
      <Input
        labelText="Practitioner Name"
        labelClass="block text-sm font-medium text-gray-700"
        name="practitionerName"
        type="text"
        placeholder="Enter Practitioner Name"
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
        placeholder="+61"
        className="block w-full p-2 rounded-md border-gray-300"
        required
      />
           <div></div> 

      <Input
        labelText="Practice Street Address"
        labelClass="block text-sm font-medium text-gray-700"
        name="practiceStreetAddress"
        type="text"
        placeholder="Enter Practice Street Address"
        className="block w-full p-2 rounded-md  border-gray-300"
        required
      />

      <div>
        <Select
          name="city"
          className="block w-full p-2 rounded-md  border-gray-300"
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
          className="block w-full p-2 rounded-md  border-gray-300"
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
        className="block w-full p-2 rounded-md  border-gray-300"
        required
      />

      <Input
        labelText="Password"
        labelClass="block text-sm font-medium text-gray-700"
        name="password"
        type="password"
        placeholder="Enter Password"
        className="block w-full p-2 rounded-md  border-gray-300"
        required
      />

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

    <div className="flex space-x-2">
      <Button className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]">
        Add Practitioner
      </Button>
      <Button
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

export default PractitionerModel;
