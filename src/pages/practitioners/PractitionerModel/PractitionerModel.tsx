import FileApi from "@api/fileApi";
// import { PractitionerApi } from "@api/practitonerApi";
import { Button, Input, Select } from "@components/common";
import { CreatePractitionerDto, PractitionerValidationSchema } from "@dto/Practitioner.dto";
import { update } from "@redux/slices/userSlice";
import { RootState } from "@redux/store";
import { AddPractitionerIcon } from "@svg";
import { useFormik } from "formik";
import { useEffect, useState, useRef } from "react";
import { FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { PractitionerApi } from "../api/practitonerApi";

interface PractitionerModelProps {
  isOpen: boolean;
  text?: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  practitionerData?: CreatePractitionerDto | null;
  onClose: () => void;
  onSuccess: () => void;
}

const PractitionerModel = ({
  isOpen,
  onClose,
  edit,
  practitionerData,
  onSuccess,
}: PractitionerModelProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const practitionerApi = new PractitionerApi();
  const fileApi = new FileApi();
  const dispatch = useDispatch();
  const modalRef = useRef<HTMLDivElement>(null);

  const currentUser = useSelector((state: RootState) => state.user_store?.user_info);
  const userRole = currentUser?.role;

  // Setup initial values based on edit mode
  const initialValues: CreatePractitionerDto = {
    firstName: practitionerData?.firstName || "",
    lastName: practitionerData?.lastName || "",
    practice_name: practitionerData?.practice_name || "",
    email: practitionerData?.email || "",
    phoneNumber: practitionerData?.phoneNumber || "",
    practice_street_address: practitionerData?.practice_street_address || "",
    city: practitionerData?.city || "",
    state: practitionerData?.state || "",
    zip_code: practitionerData?.zip_code || "",
    license_number: practitionerData?.license_number || "",
    license_type: practitionerData?.license_type || "",
    dob: practitionerData?.dob || "",
    gender: practitionerData?.gender || "male",
    password: "",
    confirmPassword: "",
    profilePicture: practitionerData?.profilePicture || null,
    isActive: practitionerData?.isActive ?? true,
  };

  // If in edit mode, add the id to the initial values
  if (edit && practitionerData && practitionerData.id) {
    initialValues.id = practitionerData.id;
  }

  const formik = useFormik<CreatePractitionerDto>({
    initialValues,
    validationSchema: PractitionerValidationSchema,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);
        setServerError(null);

        let profilePictureUrl = values.profilePicture;

        if (values.profilePicture && typeof values.profilePicture !== "string") {
          const formData = new FormData();
          formData.append("file", values.profilePicture);
          const result = await fileApi.UploadFile(formData);
          profilePictureUrl = result.url || result.location;

          if (edit && practitionerData?.profilePicture && typeof practitionerData.profilePicture === "string") {
            try {
              await fileApi.DeleteFile(practitionerData.profilePicture);
            } catch (error) {
              console.error("Failed to delete previous profile picture:", error);
            }
          }
        }

        const dataToSubmit = {
          ...values,
          profilePicture: profilePictureUrl,
          clinicalId: currentUser?._id,
          isActive: values.isActive ?? true,
        };

        if (edit && practitionerData?.id) {
          const updatedPractitioner = await practitionerApi.updatePractitioner({
            _id: practitionerData.id,
            ...dataToSubmit,
          });
          toast.success("Practitioner updated successfully!");

          // If the logged-in user is PRACTITIONER, update Redux state
          if (userRole === "PRACTITIONER") {
            dispatch(update(updatedPractitioner));
          }
        } else if (userRole === "CLINICAL") {
          await practitionerApi.createPractitioner(dataToSubmit);
          toast.success("Practitioner created successfully!");
        } else {
          console.error("Error creating/updating practitioner");
        }

        if (onSuccess) onSuccess();
        onClose();
      } catch (error: any) {
        console.error("Error creating/updating practitioner:", error);

        const errorMessage =
          error.response?.data?.message ||
          (Array.isArray(error.response?.data?.errors)
            ? error.response?.data?.errors.join(", ")
            : edit
              ? "Failed to update practitioner"
              : "Failed to create practitioner");

        setServerError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (edit && practitionerData) {
      formik.setValues({
        id: practitionerData.id,
        firstName: practitionerData.firstName || "",
        lastName: practitionerData.lastName || "",
        practice_name: practitionerData.practice_name || "",
        email: practitionerData.email || "",
        phoneNumber: practitionerData.phoneNumber || "",
        practice_street_address: practitionerData.practice_street_address || "",
        city: practitionerData.city || "",
        state: practitionerData.state || "",
        zip_code: practitionerData.zip_code || "",
        license_number: practitionerData.license_number || "",
        license_type: practitionerData.license_type || "",
        dob: practitionerData.dob || "",
        gender: practitionerData.gender || "male",
        password: "",
        confirmPassword: "",
        profilePicture: practitionerData.profilePicture || null,
        isActive: practitionerData.isActive ?? true,
      });

      if (practitionerData.profilePicture && typeof practitionerData.profilePicture === "string") {
        setImagePreview(practitionerData.profilePicture);
      }
    } else {
      formik.resetForm({
        values: {
          firstName: "",
          lastName: "",
          practice_name: "",
          email: "",
          phoneNumber: "",
          practice_street_address: "",
          city: "",
          state: "",
          zip_code: "",
          license_number: "",
          license_type: "",
          dob: "",
          gender: "male",
          password: "",
          confirmPassword: "",
          profilePicture: null,
          isActive: true,
        }
      });
      setImagePreview(null);
    }
  }, [edit, practitionerData, isOpen]);

  // Effect to lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      formik.setFieldValue("profilePicture", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  if (userRole !== "CLINICAL" && userRole !== "PRACTITIONER") {
    return (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50" onClick={onClose}>
        <div className="bg-white p-8 pt-2 rounded-lg w-[500px] max-w-full" onClick={(e) => e?.stopPropagation()}>
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
            <h2 className="font-semibold !text-lg">Access Denied</h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes className="cursor-pointer text-gray-400 hover:text-gray-500" size={18} />
            </span>
          </div>
          <div className="text-center py-6">
            <p>Only clinical and practitioners can edit practitioners.</p>
          </div>
          <div className="flex justify-center">
            <Button
              type="button"
              className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 overflow-hidden" onClick={onClose}>
      <form onSubmit={formik.handleSubmit} className="h-full w-full flex items-center justify-center py-4">
        <div 
          ref={modalRef}
          className="bg-white rounded-lg w-[840px] max-w-[90%] max-h-[90vh] flex flex-col" 
          onClick={(e) => e?.stopPropagation()}
        >
          {/* Fixed header */}
          <div className="sticky top-0 bg-white p-4 pt-2 rounded-t-lg border-b-[0.5px] border-[#111827]/10 z-10">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold !text-lg">{edit ? "Edit Practitioner" : "Add New Practitioner"}</h2>
              <span className="cursor-pointer" onClick={onClose}>
                <FaTimes className="cursor-pointer text-gray-400 hover:text-gray-500" size={18} />
              </span>
            </div>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto p-6 pt-2">
            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">{serverError}</div>
            )}

            <div className="flex flex-col items-center mt-5">
              <label htmlFor="file-upload" className="cursor-pointer relative">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Selected preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
                    <AddPractitionerIcon />
                  </div>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
              <Input
                labelText="First Name"
                labelClass="block text-sm font-medium text-gray-700"
                name="firstName"
                type="text"
                placeholder="Enter First Name"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.firstName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.firstName && formik.errors.firstName ? formik.errors.firstName : undefined}
                required
              />

              <Input
                labelText="Last Name"
                labelClass="block text-sm font-medium text-gray-700"
                name="lastName"
                type="text"
                placeholder="Enter Last Name"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.lastName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.lastName && formik.errors.lastName ? formik.errors.lastName : undefined}
                required
              />

              <Input
                labelText="Practice Name"
                labelClass="block text-sm font-medium text-gray-700"
                name="practice_name"
                type="text"
                placeholder="Enter Practice Name"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.practice_name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.practice_name && formik.errors.practice_name ? formik.errors.practice_name : undefined}
                required
              />

              <Input
                labelText="Email"
                labelClass="block text-sm font-medium text-gray-700"
                name="email"
                type="email"
                placeholder="Enter Email"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && formik.errors.email ? formik.errors.email : undefined}
                disabled={edit}
                required
              />

              <Input
                labelText="Phone Number"
                labelClass="block text-sm font-medium text-gray-700"
                name="phoneNumber"
                type="tel"
                placeholder="Enter Phone Number"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.phoneNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phoneNumber && formik.errors.phoneNumber ? formik.errors.phoneNumber : undefined}
                required
              />

              <Input
                labelText="Date of Birth"
                labelClass="block text-sm font-medium text-gray-700"
                name="dob"
                type="date"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.dob}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.dob && formik.errors.dob ? formik.errors.dob : undefined}
                required
              />

              <Select
                name="gender"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="Gender"
                formik={formik}
                value={formik.values.gender}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.gender && formik.errors.gender ? formik.errors.gender : undefined}
                options={[
                  { value: "", label: "Select Gender" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
                required
              />

              <Input
                labelText="Practice Address"
                labelClass="block text-sm font-medium text-gray-700"
                name="practice_street_address"
                type="text"
                placeholder="Enter Practice Address"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.practice_street_address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.practice_street_address && formik.errors.practice_street_address ? formik.errors.practice_street_address : undefined}
                required
              />

              <Input
                labelText="City"
                labelClass="block text-sm font-medium text-gray-700"
                name="city"
                type="text"
                placeholder="Enter City"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.city && formik.errors.city ? formik.errors.city : undefined}
                required
              />

              <Input
                labelText="State"
                labelClass="block text-sm font-medium text-gray-700"
                name="state"
                type="text"
                placeholder="Enter State"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.state}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.state && formik.errors.state ? formik.errors.state : undefined}
                required
              />

              <Input
                labelText="Zip Code"
                labelClass="block text-sm font-medium text-gray-700"
                name="zip_code"
                type="text"
                placeholder="Enter Zip Code"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.zip_code}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.zip_code && formik.errors.zip_code ? formik.errors.zip_code : undefined}
                required
              />

              <Input
                labelText="License Number"
                labelClass="block text-sm font-medium text-gray-700"
                name="license_number"
                type="text"
                placeholder="Enter License Number"
                className="block w-full p-2 rounded-md border-gray-300"
                formik={formik}
                value={formik.values.license_number}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.license_number && formik.errors.license_number ? formik.errors.license_number : undefined}
                required
              />

              <Select
                name="license_type"
                className="block w-full p-2 rounded-md border-gray-300"
                labelText="License Type"
                formik={formik}
                value={formik.values.license_type}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.license_type && formik.errors.license_type ? formik.errors.license_type : undefined}
                options={[
                  { value: "", label: "Select License Type" },
                  { value: "MD", label: "Medical Doctor (MD)" },
                  { value: "DO", label: "Doctor of Osteopathy (DO)" },
                  { value: "PHD", label: "Doctor of Philosophy (PhD)" },
                  { value: "LCSW", label: "Licensed Clinical Social Worker (LCSW)" },
                  { value: "LPC", label: "Licensed Professional Counselor (LPC)" },
                  { value: "LMFT", label: "Licensed Marriage and Family Therapist (LMFT)" },
                  { value: "NP", label: "Nurse Practitioner (NP)" },
                  { value: "PA", label: "Physician Assistant (PA)" },
                  { value: "OTHER", label: "Other" }
                ]}
                required
              />

              {!edit && (
                <>
                  <Input
                    labelText="Password"
                    labelClass="block text-sm font-medium text-gray-700"
                    name="password"
                    type="password"
                    placeholder="Enter Password"
                    className="block w-full p-2 rounded-md border-gray-300"
                    formik={formik}
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
                    required
                  />

                  <Input
                    labelText="Confirm Password"
                    labelClass="block text-sm font-medium text-gray-700"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm Password"
                    className="block w-full p-2 rounded-md border-gray-300"
                    formik={formik}
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={
                      formik.touched.confirmPassword && formik.errors.confirmPassword
                        ? formik.errors.confirmPassword
                        : undefined
                    }
                    required
                  />
                </>
              )}
            </div>
          </div>

          {/* Fixed footer */}
          <div className="sticky bottom-0 bg-white p-4 rounded-b-lg border-t border-gray-200 z-10">
            <div className="flex space-x-2">
              <Button
                type="submit"
                className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : edit ? "Update Practitioner" : "Add Practitioner"}
              </Button>
              <Button
                type="button"
                className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
                onClick={onClose}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PractitionerModel;