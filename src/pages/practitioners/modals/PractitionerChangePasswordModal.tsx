import React, { useState } from "react";
import { Button, Input } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { useFormik } from "formik";
import * as Yup from 'yup';
import { toast } from "react-toastify";
import { PractitionerApi } from "../api/practitonerApi";


type PractitionerChangePasswordModalProps = {
    isOpen: boolean;
    onClose: () => void;
    heading?: string;
    onSuccess?: () => void;
};

const PractitionerChangePasswordModal: React.FC<PractitionerChangePasswordModalProps> = ({
    isOpen,
    onClose,
    heading = "",
    onSuccess
}) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const practitionerApi = new PractitionerApi();

    const validationSchema = Yup.object({
        oldPassword: Yup.string()
            .required('Current password is required'),
        newPassword: Yup.string()
            .min(8, 'New password must be at least 8 characters')
            .required('New password is required'),
        confirmNewPassword: Yup.string()
            .oneOf([Yup.ref('newPassword')], 'Passwords must match')
            .required('Confirm password is required'),
    });

    const formik = useFormik({
        initialValues: {
            oldPassword: '',
            newPassword: '',
            confirmNewPassword: '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                setIsSubmitting(true);
                setServerError(null);

                // Call practitioner API instead of client API
                await practitionerApi.updateMyPassword({
                    oldPassword: values.oldPassword,
                    newPassword: values.newPassword,
                    confirmNewPassword: values.confirmNewPassword,
                });

                toast.success("Password changed successfully!");
                if (onSuccess) onSuccess();
                onClose();
            } catch (error: any) {
                console.error("Error changing password:", error);

                // Extract the error message from the server response if available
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
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
            onClick={onClose}
        >
            <form
                onSubmit={formik.handleSubmit}
                onClick={handleModalClick}
                className="bg-white p-8 pt-2 rounded-lg w-[600px] max-w-full"
            >
                <div className="flex justify-between items-center mt-2 border-b-[0.5px] border-[#111827]/10">
                    <h2 className="font-semibold !text-lg">Change Password {heading}</h2>
                    <span className="cursor-pointer" onClick={onClose}>
                        <FaTimes
                            className="cursor-pointer text-gray-400 hover:text-gray-500"
                            size={18}
                        />
                    </span>
                </div>

                {serverError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded my-4">
                        {serverError}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4 my-5">
                    <Input
                        labelText="Current Password"
                        labelClass="block text-sm font-medium text-gray-700"
                        name="oldPassword"
                        type="password"
                        placeholder="Enter Current Password"
                        className="block w-full p-2 rounded-md border-gray-300"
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

                <div className="flex gap-5">
                    <div className="w-[50%]">
                        <Input
                            labelText="New Password"
                            labelClass="block text-sm font-medium text-gray-700"
                            name="newPassword"
                            type="password"
                            placeholder="Create New Password"
                            className="block w-full p-2 rounded-md border-gray-300"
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

                    <div className="w-[50%]">
                        <Input
                            labelText="Confirm Password"
                            labelClass="block text-sm font-medium text-gray-700"
                            name="confirmNewPassword"
                            type="password"
                            placeholder="Confirm Password"
                            className="block w-full p-2 rounded-md border-gray-300"
                            value={formik.values.confirmNewPassword}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.confirmNewPassword && formik.errors.confirmNewPassword
                                    ? formik.errors.confirmNewPassword
                                    : undefined
                            }
                            required
                        />
                    </div>
                </div>

                <div className="flex space-x-2 justify-end mt-6">
                    <Button
                        type="button"
                        className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-[10px] hover:bg-[#c1c1c2]"
                        onClick={onClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        className={`text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] py-[10px] ${!formik.isValid || isSubmitting ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                            }`}
                        disabled={!formik.isValid || isSubmitting}
                    >
                        {isSubmitting ? 'Updating...' : 'Update Password'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default PractitionerChangePasswordModal;