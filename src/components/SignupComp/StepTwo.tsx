import { Input, Select } from "@components/common";
import { Image } from "@components/common/Image";
import gallery_img from "@assets/Images/gallery_img.svg";
import FileApi from "@api/fileApi";
import { useState, useEffect, useRef } from "react";

const StepTwo = ({ form }: any) => {
  const [showSupervisor, setShowSupervisor] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileApi = new FileApi();

  const handleLicenseTypeChange = (value: string) => {
    const associateLicenses = [
      "LPC Associate",
      "LMFT Associate",
      "Pos-Doc Fellow",
    ];

    setShowSupervisor(associateLicenses.includes(value));

    form.setFieldValue("license_type", value);
  };

  useEffect(() => {
    if (
      form.values.license_image &&
      typeof form.values.license_image === "string"
    ) {
      setPreview(form.values.license_image);
    }
  }, []);

  const isUploadingRef = useRef(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && !isUploadingRef.current) {
      isUploadingRef.current = true;
      setIsUploading(true);

      try {
        if (file.type.startsWith("image/")) {
          const reader = new FileReader();
          reader.onloadend = () => setPreview(reader.result as string);
          reader.readAsDataURL(file);
        }

        const formData = new FormData();
        formData.append("file", file);
        const result = await fileApi.UploadFile(formData);

        const fileUrl = result.url || result.location;
        form.setFieldValue("license_image", fileUrl);
        form.setFieldTouched("license_image", true);
      } catch (error) {
        console.error("Error uploading file:", error);
        form.setFieldError("license_image", "Failed to upload file");
      } finally {
        setIsUploading(false);
        isUploadingRef.current = false;
      }
    }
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
                  value: "MD",
                  label: "MD (Medical Doctor)",
                },
                {
                  value: "DO",
                  label: "DO (Doctor of Osteopathic Medicine)",
                },
                {
                  value: "NP",
                  label: "NP (Nurse Practitioner)",
                },
                {
                  value: "PA",
                  label: "PA (Physician Assistant)",
                },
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
                    {isUploading ? (
                      <div className="flex flex-col items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#3C2998]"></div>
                        <p className="text-sm mt-1 text-[#3C2998]">
                          Uploading...
                        </p>
                      </div>
                    ) : preview ? (
                      <img
                        src={preview}
                        alt="Preview"
                        className="w-20 h-20 object-contain rounded-md"
                      />
                    ) : (
                      <Image
                        src={gallery_img}
                        alt="Gallery"
                        width={30}
                        height={30}
                        className="sm:width-40 sm:height-40"
                      />
                    )}
                  </div>
                  <Input
                    type="file"
                    accept="image/*,application/pdf"
                    name="license_image"
                    className="hidden"
                    wrapperClass="!border-0"
                    onChange={handleFileChange}
                    disabled={isUploading}
                  />
                </label>
                {form.touched.license_image && form.errors.license_image && (
                  <div className="text-red-500 text-sm mt-1">
                    {form.errors.license_image}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4 pt-2">
              <div className="flex-shrink-0 pt-0.5">
                <input
                  type="checkbox"
                  name="supervisor_confirmation"
                  checked={form.values.supervisor_confirmation || false}
                  onChange={() =>
                    form.setFieldValue(
                      "supervisor_confirmation",
                      !form.values.supervisor_confirmation
                    )
                  }
                  className="h-4 w-4 sm:h-5 sm:w-5"
                />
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
