import { Input, Select } from "@components/common";
import { useState } from "react";

const StepZero = ({ form }: any) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <div>
      <div className="w-full flex">
        <div className="w-[50%] gap-5 flex">
          <div>
            <Input
              labelText="Prefix"
              name="prefix"
              placeholder="Mr."
              formik={form}
              required
            />
            {/* <p className="text-red-400">Add correct prefix</p> */}
          </div>
          <Input
            labelText="Full Name"
            name="fullName"
            placeholder="Enter Full Name"
            formik={form}
            required
          />
        </div>
        <div className="w-[50%] ml-5">
          <Input
            labelText="Practice Name"
            name="practiceName"
            placeholder="Enter Practice Name"
            formik={form}
            required
          />
        </div>
      </div>
      <div className="w-full flex">
        <div className="w-[50%]">
          <Input
            labelText="Email"
            name="email"
            placeholder="Enter Email"
            formik={form}
            required
          />
        </div>
        <div className="w-[50%] ml-5">
          <Input
            labelText="Phone Number"
            name="phoneNumber"
            placeholder="Enter Phone Number"
            formik={form}
            required
          />
        </div>
      </div>
      <div className="w-full flex">
        <div className="w-[50%]">
          <Input
            labelText="Practice Street Address"
            name="practiceStreetAddress"
            placeholder="Enter Street Address"
            formik={form}
            required
          />
        </div>
        <div className="w-[50%] ml-5">
          <Select
            labelText="City"
            placeholder="Select City"
            options={[
              { value: "new-york", label: "New York" },
              { value: "los-angeles", label: "Los Angeles" },
              { value: "chicago", label: "Chicago" },
            ]}
          />
        </div>
      </div>

      <div className="w-full flex gap-5">
        <div className="w-[50%]">
          <Select
            labelText="State"
            placeholder="Select State"
            options={[
              { value: "california", label: "California" },
              { value: "texas", label: "Texas" },
              { value: "florida", label: "Florida" },
            ]}
          />
        </div>
        <div className="w-[50%]">
          <Input
            labelText="Zip Code"
            name="zipCode"
            placeholder="00000"
            formik={form}
            required
          />
        </div>
      </div>

      <div className="w-full flex gap-5">
        <div className="w-[50%] flex relative">
          <Input
            labelText="Password"
            name="password"
            placeholder="Enter Password"
            formik={form}
            required
            type={showPassword ? "text" : "password"}
          />
          <p
            className="absolute right-3 top-[55%] transform -translate-y-1/2 text-gray-500 cursor-pointer mt-2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {/* {showPassword ? <FiEyeOff size={20} /> : <BsEye size={20} />} */}
          </p>
        </div>
        <div className="w-[50%] flex relative">
          <Input
            labelText="Confirm Password"
            name="confirmPassword"
            placeholder="Confirm Password"
            formik={form}
            required
            type={showConfirmPassword ? "text" : "password"}
          />
          <p
            className="absolute right-3 top-[55%] transform -translate-y-1/2 text-gray-500 cursor-pointer mt-2"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {/* {showConfirmPassword ? <FiEyeOff size={20} /> : <BsEye size={20} />} */}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepZero;
