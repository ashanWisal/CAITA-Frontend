import { Input, Select } from "@components/common"
import { Image } from "@components/common/Image"
import gallery_img from "@assets/Images/gallery_img.svg"


const StepTwo = ({form}:any) => {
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
              <div className="w-[49.5%]">
                <Select
                  labelText="License Type"
                  placeholder="Licensed Professional Counselor (LPC)"
                  options={[
                    { value: "california", label: "California" },
                    { value: "texas", label: "Texas" },
                    { value: "florida", label: "Florida" },
                  ]}
                />
              </div>
              <p className="font-semibold text-[18px] text-[#111827]  pb-3">
                Supervisor Information
              </p>
              <div className="w-full flex gap-5  ">
                <div className="w-[50%]">
                  <Input
                    labelText="Supervisor’s Name"
                    name="supervisorsName"
                    placeholder="Enter Supervisor’s Name"
                    formik={form}

                    required
                  />
                </div>

                <div className="w-[50%]">
                  <Select
                    labelText="Supervisor’s License Number"
                    placeholder="Enter Supervisor’s License Number"
                    options={[
                      { value: "california", label: "SUP-123456" },
                      { value: "texas", label: "SUP-345678" },
                      { value: "florida", label: "SUP-789012" },
                    ]}
                  />
                </div>
              </div>
              <div className="w-full flex gap-5 ">
                <div className="w-[50%]">
                  <Select
                    labelText="State of Supervisor’s Active License"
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
                    labelText="Supervisor’s Email Address"
                    name="emailAddress"
                    placeholder="Enter Email Address"
                    formik={form}

                    required
                  />
                </div>
              </div>
              <div className="w-full max-w-md ">
                <p className="block text-gray-700 font-medium mb-2">
                  For faster verification, Upload License Image
                </p>
                <div className="w-[567px]">
                  <label className="w-full h-[114px] flex flex-col items-center justify-center border-2 border-dashed border-[#3C2998] bg-[#F8F7FD] rounded-lg cursor-pointer">
                    <div className="flex flex-col items-center justify-center">
                      <Image
                        src={gallery_img}
                        alt="Gallery"
                        width={40}
                        height={40}
                        className="mr-28"
                      />
                      {/* <span className="text-gray-500">Upload</span> */}
                    </div>
                    <input
                      type="file"
                      className="border-0"
                      accept="image/*,application/pdf"
                      // onChange={handleFileChange}
                    />
                  </label>
                </div>
              </div>
              <div className="flex gap-4 pt-2">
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

export default StepTwo
