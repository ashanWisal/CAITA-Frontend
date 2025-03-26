import { Input, Select } from "@components/common"



const StepOne = ({ form }: any) => {
  return (
    <div>
      
      <div>
              <div className="w-full flex gap-5 ">
                <div className="w-[50%]">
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
                <div className="w-[50%]">
                  <Input
                    labelText="License Number"
                    name="licenseNumber"
                    placeholder="Enter License Number"
              formik={form}

                    required
                  />
                </div>
              </div>
              <div className="w-full flex gap-5 ">
                <div className="w-[49.5%]">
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
              <div className="flex gap-4  pt-5">
                <input type="checkbox" />
                <p className="font-normal text-[#474747] text-sm">
                  I confirm that my Licensed Supervisor is aware of my CAITA
                  subscription and acknowledges my use of the platform as a
                  supplemental tool within my scope of practice.
                </p>
              </div>
            </div>
    </div>
  )
}

export default StepOne
