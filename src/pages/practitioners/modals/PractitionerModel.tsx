import { Button, Input, Select } from "@components/common";
import { CityOption, statesAndCities } from "@data/data";
import {
  PractitionerDto,
  PractitionerModelProps,
  PractitionerValidationSchema,
} from "@dto/Practitioner.dto";
import { update } from "@redux/slices/userSlice";
import { RootState } from "@redux/store";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { PractitionerApi } from "../api/practitonerApi";

const PractitionerModel = ({
  isOpen,
  onClose,
  edit,
  practitionerData,
  onSuccess,
}: PractitionerModelProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string>("");

  const practitionerApi = new PractitionerApi();
  const dispatch = useDispatch();

  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = currentUser?.role;

  // Initialize formik
  const formik = useFormik<PractitionerDto>({
    initialValues: {
      practice_name: practitionerData?.practice_name || "",
      email: practitionerData?.email || "",
      phoneNumber: practitionerData?.phoneNumber || "",
      practice_street_address: practitionerData?.practice_street_address || "",
      city: practitionerData?.city || "",
      state: practitionerData?.state || "",
      zip_code: practitionerData?.zip_code || "",
      password: "",
      confirmPassword: "",
      id: practitionerData?.id,
      isActive: practitionerData?.isActive ?? true,
    },
    validationSchema: PractitionerValidationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);
        setServerError(null);

        const dataToSubmit = {
          ...values,
          clinicalId: currentUser?._id,
          isActive: values.isActive ?? true,
        };

        if (edit && practitionerData) {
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
          try {
            await practitionerApi.createPractitioner(dataToSubmit);
            toast.success("Practitioner created successfully!");
            if (onSuccess) onSuccess();
            onClose();
          } catch (error: any) {
            console.error("Error creating practitioner:", error);

            // Check for subscription-related errors
            if (
              error.response?.status === 403 &&
              error.response?.data?.message
            ) {
              const errorMessage = error.response.data.message;
              if (
                errorMessage.includes("subscription") ||
                errorMessage.includes("plan") ||
                errorMessage.includes("limit") ||
                errorMessage.includes("Practitioner")
              ) {
                // Special formatting for subscription limit errors
                setServerError(`Subscription Limitation: ${errorMessage}`);
                toast.error(`Subscription Error: ${errorMessage}`, {
                  autoClose: 7000, // Show for longer duration
                  closeOnClick: true,
                  position: "top-center",
                  style: {
                    backgroundColor: "#FEF2F2", // Light red background
                    color: "#991B1B", // Darker red text
                    borderLeft: "4px solid #DC2626", // Red border
                    fontWeight: "500",
                  },
                });
                return; // Stop execution after showing error
              }
            }

            // Handle other errors
            const errorMessage =
              error.response?.data?.message ||
              (Array.isArray(error.response?.data?.errors)
                ? error.response?.data?.errors.join(", ")
                : "Failed to create practitioner");

            setServerError(errorMessage);
            toast.error(errorMessage);
          }
        } else {
          console.error("Error creating/updating practitioner");
        }
      } catch (error: any) {
        console.error("General error creating/updating practitioner:", error);

        // For general errors, perform a check for subscription errors first
        if (error.response?.status === 403 && error.response?.data?.message) {
          const errorMessage = error.response.data.message;
          if (
            errorMessage.includes("subscription") ||
            errorMessage.includes("plan") ||
            errorMessage.includes("limit") ||
            errorMessage.includes("Practitioner")
          ) {
            setServerError(`Subscription Limitation: ${errorMessage}`);
            toast.error(`Subscription Error: ${errorMessage}`, {
              autoClose: 7000,
              closeOnClick: true,
              position: "top-center",
              style: {
                backgroundColor: "#FEF2F2",
                color: "#991B1B",
                borderLeft: "4px solid #DC2626",
                fontWeight: "500",
              },
            });
            return;
          }
        }

        // Handle other types of errors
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
    if (edit && practitionerData && practitionerData.state) {
      setSelectedState(practitionerData.state);
    } else {
      setSelectedState("");
    }
  }, [edit, practitionerData, isOpen]);

  // Handle the city options based on selected state
  const getCityOptions = (): CityOption[] => {
    if (!selectedState || !statesAndCities[selectedState]) {
      return [];
    }

    const cities = statesAndCities[selectedState];

    if (cities.length === 0) {
      return [];
    }

    // Handle both string arrays and object arrays
    return cities
      .map((city: string | CityOption) => {
        if (typeof city === "string") {
          return {
            value: city.toLowerCase(),
            label: city,
          };
        } else if (
          typeof city === "object" &&
          city !== null &&
          "value" in city &&
          "label" in city
        ) {
          return {
            value: (city as CityOption).value.toLowerCase(),
            label: (city as CityOption).label,
          };
        }

        // Fallback case, should not typically happen
        return {
          value: "",
          label: "",
        };
      })
      .filter((city) => city.value !== "");
  };

  if (!isOpen) return null;

  // Access control check
  if (userRole !== "CLINICAL" && userRole !== "PRACTITIONER") {
    return (
      <div
        className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4"
        onClick={onClose}
      >
        <div
          className="bg-white p-4 sm:p-6 lg:p-8 pt-2 rounded-lg w-full max-w-md mx-auto"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10 pb-2">
            <h2 className="font-semibold text-base sm:text-lg">
              Access Denied
            </h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
                className="cursor-pointer text-gray-400 hover:text-gray-500"
                size={18}
              />
            </span>
          </div>
          <div className="text-center py-4 sm:py-6">
            <p className="text-sm sm:text-base">
              Only clinical and practitioners can edit practitioners.
            </p>
          </div>
          <div className="flex justify-center">
            <Button
              type="button"
              className="text-gray-700 bg-gray-100 cursor-pointer py-3 text-center font-medium rounded-md w-full hover:bg-gray-200"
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
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <form onSubmit={formik.handleSubmit} className="w-full">
        <div
          className="bg-white p-4 sm:p-6 lg:p-8 pt-2 rounded-lg w-full max-w-[90vw] sm:max-w-2xl lg:max-w-[840px] mx-auto max-h-[90vh] overflow-y-auto"
          onClick={(e) => e?.stopPropagation()}
        >
          <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10 pb-2">
            <h2 className="font-semibold text-base sm:text-lg">
              {edit ? "Edit Practitioner" : "Add New Practitioner"}
            </h2>
            <span className="cursor-pointer" onClick={onClose}>
              <FaTimes
                className="cursor-pointer text-gray-400 hover:text-gray-500"
                size={18}
              />
            </span>
          </div>

          {/* Enhanced Error Display for Subscription Errors */}
          {serverError && (
            <div
              className={`border rounded-md px-3 py-2 sm:px-4 sm:py-3 mb-4 text-sm sm:text-base ${
                serverError.includes("Subscription")
                  ? "bg-red-50 border-red-300 text-red-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              {serverError.includes("Subscription") && (
                <div className="flex items-start mb-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-red-500 mr-2 mt-0.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="font-bold">Subscription Limit Reached</span>
                </div>
              )}
              {serverError}

              {serverError.includes("Subscription") && (
                <div className="mt-2 text-xs sm:text-sm">
                  <p className="mb-1">To add more practitioners:</p>
                  <ul className="list-disc pl-5">
                    <li>
                      Upgrade your plan to Premier for up to 5 practitioners
                    </li>
                    <li>Add additional practitioner accounts (60$ each)</li>
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 my-4 sm:my-5">
            <Input
              labelText="Practice Name*"
              labelClass="block text-xs sm:text-sm font-medium text-gray-700"
              name="practice_name"
              type="text"
              placeholder="Enter Practice Name"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              required
            />

            <Input
              labelText="Email*"
              labelClass="block text-xs sm:text-sm font-medium text-gray-700"
              name="email"
              type="email"
              placeholder="Enter Email"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              disabled={edit} // Email is disabled in edit mode
              required
            />

            <Input
              labelText="Phone Number*"
              labelClass="block text-xs sm:text-sm font-medium text-gray-700"
              name="phoneNumber"
              type="tel"
              placeholder="+61"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              required
            />
            <div className="hidden md:block"></div>

            <Input
              labelText="Practice Street Address*"
              labelClass="block text-xs sm:text-sm font-medium text-gray-700"
              name="practice_street_address"
              type="text"
              placeholder="Enter Street Address"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              required
            />

            <Input
              labelText="Zip Code*"
              labelClass="block text-xs sm:text-sm font-medium text-gray-700"
              name="zip_code"
              type="text"
              placeholder="0000"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              required
            />

            <Select
              labelText="State*"
              placeholder="Select State"
              name="state"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              value={formik.values.state}
              onChange={(e) => {
                const value = e.target.value;
                setSelectedState(value);
                formik.setFieldValue("state", value);
                formik.setFieldValue("city", ""); // Reset city when state changes
              }}
              options={[
                { value: "", label: "Select State" },
                ...Object.keys(statesAndCities).map((state: string) => {
                  const formattedState = state
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ");

                  return {
                    label: formattedState,
                    value: state.toLowerCase(),
                  };
                }),
              ]}
              required
            />

            <Select
              labelText="City*"
              placeholder="Select City"
              name="city"
              className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
              formik={formik}
              options={[
                { value: "", label: "Select City" },
                ...getCityOptions(),
              ]}
              disabled={!selectedState} // Disable if no state selected
              required
            />

            {/* Show password fields only in create mode, not in edit mode */}
            {!edit && (
              <>
                <Input
                  labelText="Password*"
                  labelClass="block text-xs sm:text-sm font-medium text-gray-700"
                  name="password"
                  type="password"
                  placeholder="Enter Password"
                  className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
                  formik={formik}
                  required
                />

                <Input
                  labelText="Confirm Password*"
                  labelClass="block text-xs sm:text-sm font-medium text-gray-700"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className="block w-full p-2 text-sm sm:text-base rounded-md border-gray-300"
                  formik={formik}
                  required
                />
              </>
            )}
          </div>

          <div className="flex md:flex-row flex-col md:gap-2 gap-1 md:w-1/2 mt-4">
            <Button
              type="submit"
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-2 sm:py-2.5 md:py-[1px] px-3 sm:px-4 md:px w-full xs:w-auto text-xs sm:text-sm md:text-base rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Processing..."
                : edit
                ? "Update Practitioner"
                : "Add Practitioner"}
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

export default PractitionerModel;
