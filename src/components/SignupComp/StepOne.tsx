import { Input, Select } from "@components/common";

const StepOne = ({ form }: any) => {
  return (
    <div className="">
      <div>
    
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="w-full md:w-1/2">
            <Select
              labelText="State of Licensure"
              placeholder="Select State"
              options={[
                { value: "california", label: "California" },
                { value: "texas", label: "Texas" },
                { value: "florida", label: "Florida" },
              ]}
            />
          </div>
          <div className="w-full md:w-1/2">
            <Input
              labelText="License Number"
              name="licenseNumber"
              placeholder="Enter License Number"
              formik={form}
              required
              className="pl-3 lg:pl-0" 

            />
          </div>
        </div>
    
        <div className="flex mb-4">
          <div className="w-full md:w-1/2">
            <Select
              labelText="License Type"
              placeholder="Enter Email"
              options={[
                { value: "abc", label: "abc@example.com" },
                { value: "abc", label: "abc@example.com" },
                { value: "abc", label: "abc@example.com" },
              ]}
            />
          </div>
        </div>
        
        <div className="flex gap-3 sm:gap-4 pt-3 sm:pt-5">
          <div className="flex-shrink-0 pt-0.5">
            <input type="checkbox" className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <p className="font-normal text-[#474747] text-xs sm:text-sm">
            I confirm that my Licensed Supervisor is aware of my CAITA
            subscription and acknowledges my use of the platform as a
            supplemental tool within my scope of practice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepOne;