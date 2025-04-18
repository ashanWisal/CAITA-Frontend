import React, { useState } from "react";
import { Button, Input } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { ClientApi } from "../api/clientApi";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import ClinicalApi from "@api/clinicalApi";

type ChangePasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  heading?: string;
  onSuccess?: () => void;
};

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  heading = "",
  onSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const userRole = useSelector(
    (state: RootState) => state.user_store?.user_info.role
  );
  const clientApi = new ClientApi();
  const clinicalApi = new ClinicalApi();

  const validationSchema = Yup.object({
    oldPassword: Yup.string().required("Current password is required"),
    newPassword: Yup.string()
      .min(8, "New password must be at least 8 characters")
      .required("New password is required"),
    confirmNewPassword: Yup.string()
      .oneOf([Yup.ref("newPassword")], "Passwords must match")
      .required("Confirm password is required"),
  });

  const formik = useFormik({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);
        setServerError(null);
        if (userRole === "CLIENT") {
          await clientApi.updateMyPassword({
            oldPassword: values?.oldPassword,
            newPassword: values?.newPassword,
            confirmNewPassword: values?.confirmNewPassword,
          });
        } else {
          await clinicalApi.updateClinicalPassword({
            oldPassword: values?.oldPassword,
            newPassword: values?.newPassword,
            confirmNewPassword: values?.confirmNewPassword,
          });
        }

        toast.success("Password changed successfully!");
        if (onSuccess) onSuccess();
        onClose();
      } catch (error: any) {
        console.error("Error changing password:", error);

         const errorMessage =
          error.response?.data?.message ||
          (Array.isArray(error.response?.data?.errors)
            ? error.response?.data?.errors.join(", ")
            : "Failed to change password");

        setServerError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={formik.handleSubmit}
        onClick={handleModalClick}
        className="bg-white p-4 sm:p-6 md:p-8 pt-2 rounded-lg w-full max-w-[95%] sm:max-w-[90%] md:max-w-[600px]"
      >
        <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10 pb-2">
          <h2 className="font-semibold text-base sm:text-lg">Change Password {heading}</h2>
          <span className="cursor-pointer" onClick={onClose}>
            <FaTimes
              className="cursor-pointer text-gray-400 hover:text-gray-500"
              size={18}
            />
          </span>
        </div>

        {serverError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded my-3 sm:my-4 text-sm sm:text-base">
            {serverError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:gap-4 my-4 sm:my-5">
          <Input
            labelText="Current Password"
            labelClass="block text-sm font-medium text-gray-700"
            name="oldPassword"
            type="password"
            placeholder="Enter Current Password"
            className="block w-full p-2 rounded-md border-gray-300 text-sm sm:text-base"
            value={formik.values.oldPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.oldPassword && formik.errors.oldPassword
                ? formik.errors.oldPassword
                : undefined
            }
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
          <div className="w-full sm:w-[50%]">
            <Input
              labelText="New Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="newPassword"
              type="password"
              placeholder="Create New Password"
              className="block w-full p-2 rounded-md border-gray-300 text-sm sm:text-base"
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.newPassword && formik.errors.newPassword
                  ? formik.errors.newPassword
                  : undefined
              }
              required
            />
          </div>

          <div className="w-full sm:w-[50%]">
            <Input
              labelText="Confirm Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmNewPassword"
              type="password"
              placeholder="Confirm Password"
              className="block w-full p-2 rounded-md border-gray-300 text-sm sm:text-base"
              value={formik.values.confirmNewPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={
                formik.touched.confirmNewPassword &&
                formik.errors.confirmNewPassword
                  ? formik.errors.confirmNewPassword
                  : undefined
              }
              required
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 justify-end mt-4 sm:mt-6">
          <Button
            type="button"
            className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-2 sm:py-[10px] px-4 text-sm sm:text-base hover:bg-[#c1c1c2] w-full sm:w-auto"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className={`text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] py-2 sm:py-[10px] px-4 text-sm sm:text-base w-full sm:w-auto ${
              !formik.isValid || isSubmitting
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer"
            }`}
            disabled={!formik.isValid || isSubmitting}
          >
            {isSubmitting ? "Updating..." : "Update Password"}
          </Button>
        </div>
      </form>
    </div>
  );
};