import { Input, Select } from "@components/common";
import { Image } from "@components/common/Image";
import gallery_img from "@assets/Images/gallery_img.svg";
import { useState } from "react";

const StepTwo = ({ form }: any) => {
  const [showSupervisor, setShowSupervisor] = useState(false);
  const [licenseType, setLicenseType] = useState("");

  // const handleLicenseTypeChange = (value: string) => {

  //   if (value) {
  //     setShowSupervisor(true);
  //   } else {
  //     setShowSupervisor(false);
  //   }
  // };
  const handleLicenseTypeChange = (value: string) => {
    // Define the associate-level licenses
    const associateLicenses = [
      "LPC Associate",
      "LMFT Associate",
      "Pos-Doc Fellow"
    ];

    // Check if the selected license is in the associate-level list
    setShowSupervisor(associateLicenses.includes(value));

    // Update Formik value
    form.setFieldValue("license_type", value);
  };
  

  return (
    <div className="">
      <div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="w-full md:w-1/2">
            <Select
              labelText="State of Licensure"
              placeholder="Select State"
              name="state_of_license"
              formik={form}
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
              name="license_number"
              placeholder="Enter License Number"
              formik={form}
              required
              className="pl-3 lg:pl-0"
            />
          </div>
        </div>

        <div className="mb-4">
          <div className="w-full md:w-1/2">
          <Select
              labelText="License Type"
              placeholder="Select license type"
              name="license_type"
              formik={form}
              onChange={(e) => handleLicenseTypeChange(e.target.value)}
              value={form.values.license_type}
              options={[
                {
                  value: "LPC",
                  label: "Licensed Professional Counselor (LPC)",
                },
                {
                  value: "LMHC",
                  label: "Licensed Mental Health Counselor (LMHC)",
                },
                {
                  value: "LCSW",
                  label: "Licensed Clinical Social Worker (LCSW)",
                },
                {
                  value: "LMFT",
                  label: "Licensed Marriage and Family Therapist (LMFT)",
                },
                { value: "Psychologist", label: "Licensed Psychologist" },
                { value: "MD", label: "Licensed Psychiatrist (MD)" },
                { value: "Psychiatric Nurse Practitioner", label: "Psychiatric Nurse Practitioner" },
                { value: "LPC Associate", label: "LPC Associate" },
                { value: "LMFT Associate", label: "LMFT Associate" },
                { value: "Pos-Doc Fellow", label: "Pos-Doc Fellow" },
              ]}
            />
          </div>
        </div>

        {/* Supervisor Information Section */}
        {showSupervisor && (
          <div>
            <p className="font-semibold text-base sm:text-lg md:text-[18px] text-[#111827] pb-2 sm:pb-3 mt-2">
              Supervisor Information
            </p>

            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="w-full md:w-1/2">
                <Input
                  labelText="Supervisor's Name"
                  name="supervisor_name"
                  placeholder="Enter Supervisor's Name"
                  formik={form}
                  required
                  className="pl-3 lg:pl-0"
                />
              </div>
              <div className="w-full md:w-1/2">
                <Select
                  labelText="Supervisor's License Number"
                  placeholder="Enter Supervisor's License Number"
                  name="supervisor_license_number"
                  formik={form}
                  options={[
                    { value: "california", label: "SUP-123456" },
                    { value: "texas", label: "SUP-345678" },
                    { value: "florida", label: "SUP-789012" },
                  ]}
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="w-full md:w-1/2">
                <Select
                  labelText="State of Supervisor's Active License"
                  placeholder="Select State"
                  name="state_of_supervisor_active_license"
                  formik={form}
                  options={[
                    { value: "Alabama", label: "Alabama" },
                    { value: "Alaska", label: "Alaska" },
                    { value: "California", label: "California" },
                    { value: "Colorado", label: "Colorado" },
                    { value: "Connecticut", label: "Connecticut" },
                    { value: "Delaware", label: "Delaware" },
                    { value: "Florida", label: "Florida" },
                    { value: "Hawaii", label: "Hawaii" },
                    { value: "Illinois", label: "Illinois" },
                    { value: "Indiana", label: "Indiana" },
                    { value: "Kansas", label: "Kansas" },
                    { value: "Kentucky", label: "Kentucky" },
                  ]}
                />
              </div>
              <div className="w-full md:w-1/2">
                <Input
                  labelText="Supervisor's Email Address"
                  name="supervisors_email_address"
                  placeholder="Enter Email Address"
                  formik={form}
                  required
                  className="pl-3 lg:pl-0"
                />
              </div>
            </div>

            <div className="w-full mb-4">
              <p className="block text-gray-700 font-medium mb-2 text-sm sm:text-base">
                For faster verification, Upload License Image
              </p>
              <div className="w-full">
                <label className="md:w-[49%] h-[90px] sm:h-[114px] flex flex-col items-center justify-center border-2 border-dashed border-[#3C2998] bg-[#F8F7FD] rounded-lg cursor-pointer">
                  <div className="flex flex-col items-center justify-center">
                    <Image
                      src={gallery_img}
                      alt="Gallery"
                      width={30}
                      height={30}
                      className="sm:width-40 sm:height-40"
                    />
                  </div>
                  <input
                    type="file"
                    className="border-0"
                    accept="image/*,application/pdf"
                  />
                </label>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 pt-2">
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
        )}
      </div>
    </div>
  );
};

export default StepTwo;
