import FileApi from "@api/fileApi";
import { Button, Input, Select } from "@components/common";
import { update } from "@redux/slices/userSlice";
import { RootState } from "@redux/store";
import { AddClientIcon } from "@svg";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { ClientApi } from "../api/clientApi";
import { ClientValidationSchema, CreateClientDto } from "../dtos/Client.dto";
import usaFlage from "@assets/Images/usa_flag.svg";

interface AddNewClientModelProps {
  isOpen: boolean;
  text?: string;
  placeholder?: string;
  imagePreview?: string | null;
  edit?: boolean;
  clientData?: CreateClientDto | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const AddNewClientModel = ({
  isOpen,
  onClose,
  edit,
  clientData,
  onSuccess,
}: AddNewClientModelProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const clientApi = new ClientApi();
  const fileApi = new FileApi();
  const dispatch = useDispatch();

  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = currentUser?.role;

  // Setup initial values based on edit mode
  const initialValues: CreateClientDto = {
    firstName: clientData?.firstName || "",
    lastName: clientData?.lastName || "",
    email: clientData?.email || "",
    phoneNumber: clientData?.phoneNumber || "",
    dob: clientData?.dob || "",
    gender: clientData?.gender || "male",
    password: "",
    confirmPassword: "",
    profilePicture: clientData?.profilePicture || null,
    isActive: clientData?.isActive ?? true,
  };

  // If in edit mode, add the id to the initial values
  if (edit && clientData && clientData.id) {
    initialValues.id = clientData.id;
  }

  const formik = useFormik<CreateClientDto>({
    initialValues,
    validationSchema: ClientValidationSchema,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);
        setServerError(null);

        let profilePictureUrl = values.profilePicture;

        if (
          values.profilePicture &&
          typeof values.profilePicture !== "string"
        ) {
          const formData = new FormData();
          formData.append("file", values.profilePicture);
          const result = await fileApi.UploadFile(formData);
          profilePictureUrl = result.url || result.location;

          if (
            edit &&
            clientData?.profilePicture &&
            typeof clientData.profilePicture === "string"
          ) {
            try {
              await fileApi.DeleteFile(clientData.profilePicture);
            } catch (error) {
              console.error(
                "Failed to delete previous profile picture:",
                error
              );
            }
          }
        }

        const dataToSubmit = {
          ...values,
          profilePicture: profilePictureUrl,
          clinicalId: currentUser?._id,
          isActive: values.isActive ?? true,
        };

        if (edit && clientData?.id) {
          try {
            const updatedClient = await clientApi.updateClient({
              _id: clientData.id,
              ...dataToSubmit,
            });

            toast.success("Client updated successfully!");
            if (onSuccess) onSuccess();
            onClose();
          } catch (error: any) {
            console.error("Error updating client:", error);

            // Check for subscription errors
            if (
              error.response?.status === 403 &&
              error.response?.data?.message
            ) {
              const errorMessage = error.response.data.message;
              if (
                errorMessage.includes("subscription") ||
                errorMessage.includes("plan") ||
                errorMessage.includes("limit")
              ) {
                setServerError(`Subscription Limitation: ${errorMessage}`);
                toast.error(`Subscription Error: ${errorMessage}`, {
                  autoClose: 5000,
                  closeOnClick: true,
                  position: "top-center",
                });
              } else {
                setServerError(errorMessage);
                toast.error(errorMessage);
              }
            } else {
              setServerError(error.message || "Failed to update client");
              toast.error(error.message || "Failed to update client");
            }
          }
        } else if (userRole === "CLINICAL") {
          try {
            await clientApi.createClient(dataToSubmit);
            toast.success("Client created successfully!");
            if (onSuccess) onSuccess();
            onClose();
          } catch (error: any) {
            console.error("Error creating client:", error);

            // Check for subscription errors
            if (
              error.response?.status === 403 &&
              error.response?.data?.message
            ) {
              const errorMessage = error.response.data.message;
              if (
                errorMessage.includes("subscription") ||
                errorMessage.includes("plan") ||
                errorMessage.includes("limit")
              ) {
                setServerError(`Subscription Limitation: ${errorMessage}`);
                toast.error(`Subscription Error: ${errorMessage}`, {
                  autoClose: 5000,
                  closeOnClick: true,
                  position: "top-center",
                });
              } else {
                setServerError(errorMessage);
                toast.error(errorMessage);
              }
            } else {
              setServerError(error.message || "Failed to create client");
              toast.error(error.message || "Failed to create client");
            }
          }
        }
      } catch (error: any) {
        console.error("General error:", error);
        setServerError(error.message || "An unexpected error occurred");
        toast.error(error.message || "An unexpected error occurred");
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  useEffect(() => {
    if (edit && clientData) {
      // Make sure to include the id in the form values for edit mode
      formik.setValues({
        id: clientData.id,
        firstName: clientData.firstName || "",
        lastName: clientData.lastName || "",
        email: clientData.email || "",
        phoneNumber: clientData.phoneNumber || "",
        dob: clientData.dob || "",
        gender: clientData.gender || "male",
        password: "",
        confirmPassword: "",
        profilePicture: clientData.profilePicture || null,
        isActive: clientData.isActive ?? true,
      });

      if (
        clientData.profilePicture &&
        typeof clientData.profilePicture === "string"
      ) {
        setImagePreview(clientData.profilePicture);
      }
    } else {
      // Clear id for new client mode
      formik.resetForm({
        values: {
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          dob: "",
          gender: "male",
          password: "",
          confirmPassword: "",
          profilePicture: null,
          isActive: true,
        },
      });
      setImagePreview(null);
    }
  }, [edit, clientData, isOpen]);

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

  useEffect(() => {
    console.log("Form errors:", formik.errors);
    console.log("Touched fields:", formik.touched);
    console.log("Form values:", formik.values);
    console.log("Edit mode:", edit);
  }, [formik.errors, formik.touched, formik.values, edit]);

  if (!isOpen) return null;

  if (userRole !== "CLINICAL" && userRole !== "CLIENT") {
    return (
      <div
        className="fixed inset-0 bg-black/50 flex justify-center items-start sm:items-center z-50 p-3 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="bg-white p-3 sm:p-4 md:p-6 pt-2 rounded-lg w-full max-w-md mx-auto my-4 sm:my-0"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10 pb-2">
            <h2 className="font-semibold text-base sm:!text-lg">
              Access Denied
            </h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
                className="cursor-pointer text-gray-400 hover:text-gray-500"
                size={16}
              />
            </span>
          </div>
          <div className="text-center py-4 sm:py-6">
            <p className="text-sm sm:text-base">
              Only clinical and clients can edit clients.
            </p>
          </div>
          <div className="flex justify-center">
            <Button
              type="button"
              className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-2 sm:py-2.5 md:py-[10px] px-3 sm:px-4 md:px-6 hover:bg-[#c1c1c2] text-xs sm:text-sm md:text-base rounded-md min-w-24 sm:min-w-28 md:min-w-32"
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
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-start z-50 p-2 overflow-y-auto"
      onClick={onClose}
    >
      <form onSubmit={formik.handleSubmit} className="w-full py-4 sm:py-8">
        <div
          className="bg-white p-3 sm:p-4 md:p-6 pt-2 rounded-lg w-full max-w-4xl mx-auto"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10 pb-2">
            <h2 className="font-semibold text-base sm:!text-lg">
              {edit ? "Edit Client" : "Add New Client"}
            </h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
                className="cursor-pointer text-gray-400 hover:text-gray-500"
                size={16}
              />
            </span>
          </div>

          {serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {serverError}
            </div>
          )}

          <div className="flex flex-col items-center mt-3 sm:mt-5">
            <label htmlFor="file-upload" className="cursor-pointer relative">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Selected preview"
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-gray-200"
                />
              ) : (
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-gray-100 flex items-center justify-center">
                  <AddClientIcon />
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-3 sm:my-5">
            <Input
              labelText="First Name"
              labelClass="block text-sm font-medium text-gray-700"
              name="firstName"
              type="text"
              placeholder="Enter First Name"
              className="block w-full p-2 rounded-md border-gray-300 text-sm"
              formik={formik}
              required
            />

            <Input
              labelText="Last Name"
              labelClass="block text-sm font-medium text-gray-700"
              name="lastName"
              type="text"
              placeholder="Enter Last Name"
              className="block w-full p-2 rounded-md border-gray-300 text-sm"
              formik={formik}
              required
            />

            <Input
              labelText="Email"
              labelClass="block text-sm font-medium text-gray-700"
              name="email"
              type="email"
              placeholder="Enter Email"
              className="block w-full p-2 rounded-md border-gray-300 text-sm"
              formik={formik}
              disabled={edit}
              required
            />

            <div className="relative">
              <img
                src={usaFlage}
                alt="flag"
                className="absolute left-2 sm:left-3 top-11 sm:top-12 transform -translate-y-1/2 w-5 h-6 sm:w-6 sm:h-8 md:w-7 md:h-9 z-10"
              />
              <Input
                labelText="Phone Number"
                labelClass="block text-sm font-medium text-gray-700"
                name="phoneNumber"
                type="tel"
                placeholder="+61"
                className="block w-full p-2 rounded-md border-gray-300 pl-8 sm:pl-10 text-sm"
                formik={formik}
                required
              />
            </div>

            <Input
              labelText="Date of Birth"
              labelClass="block text-sm font-medium text-gray-700"
              name="dob"
              type="date"
              className="block w-full p-2 rounded-md border-gray-300 text-sm"
              formik={formik}
              required
            />

            <Select
              name="gender"
              className="block w-full p-2 rounded-md border-gray-300 text-sm"
              labelText="Gender"
              formik={formik}
              options={[
                { value: "", label: "Select Gender" },
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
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
                  className="block w-full p-2 rounded-md border-gray-300 text-sm"
                  formik={formik}
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.password && formik.errors.password
                      ? formik.errors.password
                      : undefined
                  }
                  required
                />

                <Input
                  labelText="Confirm Password"
                  labelClass="block text-sm font-medium text-gray-700"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className="block w-full p-2 rounded-md border-gray-300 text-sm"
                  formik={formik}
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                      ? formik.errors.confirmPassword
                      : undefined
                  }
                  required
                />
              </>
            )}
          </div>

          <div className="flex md:flex-row flex-col md:gap-2 gap-1 md:w-1/2 mt-4">
            <Button
              type="submit"
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-2 sm:py-2.5 md:py-[1px] px-3 sm:px-4 md:px- w-full xs:w-auto text-xs sm:text-sm md:text-base rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Processing..."
                : edit
                ? "Update Client"
                : "Add Client"}
            </Button>
            <Button
              type="button"
              className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-2 sm:py-2.5 md:py-[10px] px-3 sm:px-4 md:px-6 hover:bg-[#c1c1c2] w-full xs:w-auto text-xs sm:text-sm md:text-base rounded-md"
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
