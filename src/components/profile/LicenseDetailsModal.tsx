import { Button, Input, Select } from "@components/common";
import { FaTimes } from "react-icons/fa";
import React, { useRef, useState } from "react";

import LicenseLargeImg from "@assets/Images/LicenseLargeImg.png";
import { useFormik } from "formik";
import { LicenseDetailsDto } from "@dto/LicenseDetails.dto";
import ClinicalApi from "@api/clinicalApi";
import { toast } from "react-toastify";
import FileApi from "@api/fileApi";

interface AddNPractitionerModelProps {
  isOpen: number;
  heading: string;
  edit?: boolean;
  onClose: (val: number) => void;
  clinicianData?: any;
}

const LicenseDetailsModal = ({
  isOpen,
  onClose,
  heading,
  edit,
  clinicianData,
}: AddNPractitionerModelProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(
    clinicianData?.license_image || null
  );
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const fileApi = new FileApi();

  const formik = useFormik({
    initialValues: clinicianData
      ? {
          stateOfLicensure: clinicianData?.state_of_license || "",
          licenseNumber: clinicianData?.license_number || "",
          licenseType: clinicianData?.license_type || "",
          supervisorName: clinicianData?.supervisor_name || "",
          supervisorLicenseNumber:
            clinicianData?.supervisor_license_number || "",
          supervisorLicenseState:
            clinicianData?.state_of_supervisor_active_license || "",
          supervisorEmail: clinicianData?.supervisors_email_address || "",
        }
      : new LicenseDetailsDto(),

    validationSchema: LicenseDetailsDto.yupSchema(),
    enableReinitialize: true,

    onSubmit: async (values, { resetForm }) => {
      try {
        const clinicalApi = new ClinicalApi();

        let licenseImageUrl = previewImage;

        // STEP 1: Upload file first if selected
        if (selectedFile) {
          try {
            setUploading(true);
            const formData = new FormData();
            formData.append("file", selectedFile);

            const uploadRes = await fileApi.UploadFile(formData); // <-- your file upload API
            licenseImageUrl = uploadRes.url || uploadRes.location;

            if (!licenseImageUrl) throw new Error("Image upload failed");
          } catch (err) {
            toast.error("License image upload failed.");
            setUploading(false);
            return;
          }
        }

        setUploading(true);

        // STEP 2: Submit clinician update with the uploaded image URL
        const payload = {
          ...clinicianData,
          state_of_license: values.stateOfLicensure,
          license_number: values.licenseNumber,
          license_type: values.licenseType,
          supervisor_name: values.supervisorName,
          supervisor_license_number: values.supervisorLicenseNumber,
          state_of_supervisor_active_license: values.supervisorLicenseState,
          supervisors_email_address: values.supervisorEmail,
          license_image: licenseImageUrl,
        };

        const response = await clinicalApi.updateClinician(payload);

        if (response?.data?.uuid) {
          toast.success("License details updated successfully!");
          onClose(3);
          resetForm();
        } else {
          toast.error("Failed to update license details.");
        }
      } catch (error) {
        console.error("Update error:", error);
        toast.error("Something went wrong.");
      } finally {
        setUploading(false);
      }
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-[60]"
      onClick={() => onClose(0)}
    >
      <div
        className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mt-2 border-b border-[#111827]/10">
          <h2 className="font-medium text-[#071437] text-sm">
            {edit ? "Update" : "Edit License Details"} {heading}
          </h2>
          <button onClick={() => onClose(0)} aria-label="Close">
            <FaTimes className="text-gray-400 hover:text-gray-500" size={18} />
          </button>
        </div>

        <form onSubmit={formik.handleSubmit}>
          <div className="grid grid-cols-2 gap-4 my-5">
            <Select
              name="stateOfLicensure"
              labelText="State of Licensure"
              options={[
                { value: "", label: "Select State" },
                { value: "new-york", label: "New York" },
                { value: "los-angeles", label: "Los Angeles" },
                { value: "chicago", label: "Chicago" },
              ]}
              formik={formik}
              required
            />

            <Input
              labelText="License Number"
              name="licenseNumber"
              placeholder="Enter License Number"
              formik={formik}
              required
            />

            <Select
              name="licenseType"
              labelText="License Type"
              options={[
                { value: "", label: "Enter License" },
                { value: "cdd-12", label: "cdd-12" },
                { value: "cqm-231", label: "cqm-231" },
                { value: "omm-233", label: "omm-233" },
              ]}
              formik={formik}
              required
            />

            <div></div>
            <p className="text-[#111827] text-[16px] font-medium">
              Supervisor Information
            </p>
            <div></div>

            <Input
              labelText="Supervisor's Name"
              name="supervisorName"
              placeholder="Enter Supervisor's Name"
              formik={formik}
              required
            />

            <Select
              name="supervisorLicenseNumber"
              labelText="Supervisor's License Number"
              options={[
                { value: "", label: "Enter Supervisor's License Number" },
                { value: "C2233", label: "C2233" },
                { value: "p332", label: "p332" },
                { value: "F-3222", label: "F-3222" },
              ]}
              formik={formik}
              required
            />

            <Select
              name="supervisorLicenseState"
              labelText="State of Supervisor's Active License"
              options={[
                { value: "", label: "Select State" },
                { value: "california", label: "California" },
                { value: "texas", label: "Texas" },
                { value: "florida", label: "Florida" },
              ]}
              formik={formik}
              required
            />

            <Input
              labelText="Supervisor's Email Address"
              name="supervisorEmail"
              type="email"
              placeholder="Enter Email Address"
              formik={formik}
              required
            />
          </div>

          <p className="text-[#111827] text-[16px] font-medium mb-2">
            For faster verification, Upload License Image
          </p>

          <div
            className="cursor-pointer mb-4 border rounded-md border-dashed p-4 text-center"
            onClick={() => fileInputRef.current?.click()}
          >
            {previewImage ? (
              <img
                src={previewImage}
                alt="Preview"
                className="h-48 object-contain mx-auto"
              />
            ) : (
              <img
                src={LicenseLargeImg}
                alt="Default License"
                className="h-32 mx-auto"
              />
            )}
            <p className="mt-2 text-sm text-gray-500">
              Click to upload a new image
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          <div className="flex space-x-2 justify-end h-[46px]">
            <Button
              type="submit"
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222]"
              disabled={uploading}
            >
              {uploading ? "Updating..." : "Update Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LicenseDetailsModal;
