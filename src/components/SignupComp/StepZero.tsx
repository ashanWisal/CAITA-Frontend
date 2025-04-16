import { Input, Select } from "@components/common";
import { useState } from "react";
import { FiEyeOff } from "react-icons/fi";
import { BsEye } from "react-icons/bs";
import { statesAndCities } from "@data/data";

const StepZero = ({ form }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedState, setSelectedState] = useState<string>("");

  return (
    <div className="">
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="w-full md:w-1/2 flex flex-col sm:flex-row gap-4">
          <div className="w-full sm:w-1/3">
            <Input
              labelText="Prefix"
              name="prefix"
              placeholder="Mr."
              formik={form}
              required
              className="pl-3 lg:pl-0"
            />
          </div>
          <div className="w-full sm:w-2/3">
            <Input
              labelText="Full Name"
              name="full_name"
              placeholder="Enter Full Name"
              formik={form}
              required
              className="pl-3 lg:pl-0"
            />
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <Input
            labelText="Practice Name"
            name="practice_name"
            placeholder="Enter Practice Name"
            formik={form}
            required
            className="pl-3 lg:pl-0"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="w-full md:w-1/2">
          <Input
            labelText="Email"
            name="email"
            placeholder="Enter Email"
            formik={form}
            required
            className="pl-3 lg:pl-0"
          />
        </div>
        <div className="w-full md:w-1/2">
          <Input
            labelText="Phone Number"
            name="phone_number"
            placeholder="Enter Phone Number"
            formik={form}
            required
            className="pl-3 lg:pl-0"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <div className="w-full md:w-1/2">
          <Input
            labelText="Practice Street Address"
            name="practice_street_address"
            placeholder="Enter Street Address"
            formik={form}
            required
            className="pl-3 lg:pl-0"
          />
        </div>
        <div className="w-full md:w-1/2">
          <Input
            labelText="Zip Code"
            name="zip_code"
            placeholder="00000"
            formik={form}
            required
            className="pl-3 lg:pl-0"
          />
        </div>
      </div>
      {/* state and city dropdown */}

      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {/* State Dropdown */}
        <div className="w-full md:w-1/2">
          <Select
            labelText="State"
            placeholder="Select State"
            name="state"
            formik={form}
            required
            options={Object.keys(statesAndCities).map((state: string) => {
              const formattedState = state
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

              return {
                label: formattedState,
                value: state.toLowerCase(),
              };
            })}
            className="ml-[2px]"
            onChange={(e: any) => {
              const value = e.target.value;
              setSelectedState(value);
              form.setFieldValue("state", value);
              form.setFieldValue("city", "");
            }}
          />
        </div>

        <div className="w-full md:w-1/2">
          <Select
            labelText="City"
            placeholder="Select City"
            name="city"
            formik={form}
            options={selectedState ? statesAndCities[selectedState] || [] : []}
            disabled={!selectedState} 
            className={`ml-[2px] ${
              !selectedState ? "opacity-50 cursor-not-allowed" : ""
            }`}
          />
        </div>
      </div>

      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-1/2 relative">
          <Input
            labelText="Password"
            name="password"
            placeholder="Enter Password"
            formik={form}
            required
            className="pl-3 lg:pl-0"
            type={showPassword ? "text" : "password"}
          />
          <div className="absolute right-3 top-7.5 h-10 flex items-center">
            <button
              type="button"
              className="text-gray-500 focus:outline-none"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <FiEyeOff size={18} className="sm:text-lg cursor-pointer" />
              ) : (
                <BsEye size={18} className="sm:text-lg cursor-pointer" />
              )}
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2 relative">
          <Input
            labelText="Confirm Password"
            name="confirmPassword"
            placeholder="Confirm Password"
            className="pl-3 lg:pl-0"
            formik={form}
            required
            type={showConfirmPassword ? "text" : "password"}
          />
          <div className="absolute right-3 top-7.5 h-10 flex items-center">
            <button
              type="button"
              className="text-gray-500 focus:outline-none"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <FiEyeOff size={18} className="sm:text-lg cursor-pointer" />
              ) : (
                <BsEye size={18} className="sm:text-lg cursor-pointer" />
              )}
            </button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default StepZero;
