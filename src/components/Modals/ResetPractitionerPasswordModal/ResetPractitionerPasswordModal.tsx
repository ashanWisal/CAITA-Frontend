import { useFormik } from "formik";
import { Button, Input } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { useState } from "react";
import { toast } from "react-toastify";
import * as Yup from 'yup';
import { PractitionerApi } from "@pages/practitioners/api/practitonerApi";

interface ResetPractitionerPasswordModalProps {
    isOpen: boolean;
    onClose: () => void;
    practitionerId: string;
    practitionerName: string;
    onSuccess?: () => void;
}

const ResetPractitionerPasswordModal = ({
    isOpen,
    onClose,
    practitionerId,
    practitionerName,
    onSuccess,
}: ResetPractitionerPasswordModalProps) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const practitionerApi = new PractitionerApi();

    const validationSchema = Yup.object({
        newPassword: Yup.string()
            .min(8, 'Password must be at least 8 characters')
            .required('New password is required'),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref('newPassword')], 'Passwords must match')
            .required('Confirm password is required'),
    });

    const formik = useFormik({
        initialValues: {
            newPassword: '',
            confirmPassword: '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                setIsSubmitting(true);
                setServerError(null);

                await practitionerApi.resetPractitionerPassword({
                    practitionerId,
                    newPassword: values.newPassword,
                    confirmPassword: values.confirmPassword,
                });

                toast.success("Practitioner password reset successfully!");
                if (onSuccess) onSuccess();
                onClose();
            } catch (error: any) {
                console.error("Error resetting practitioner password:", error);

                // Extract the error message from the server response if available
                const errorMessage =
                    error.response?.data?.message ||
                    (Array.isArray(error.response?.data?.errors)
                        ? error.response?.data?.errors.join(", ")
                        : "Failed to reset practitioner password");

                setServerError(errorMessage);
                toast.error(errorMessage);
            } finally {
                setIsSubmitting(false);
            }
        },
    });

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4"
            onClick={onClose}
        >
            <form onSubmit={formik.handleSubmit} className="w-full max-w-[500px]">
                <div
                    className="bg-white p-4 sm:p-6 md:p-8 pt-2 rounded-lg w-full"
                    onClick={(e) => e?.stopPropagation()}
                >
                    <div className="flex justify-between items-center mt-2 pb-2 border-b-[0.5px] border-[#111827]/10">
                        <h2 className="font-semibold text-base sm:text-lg">Update Practitioner Password</h2>
                        <span className="cursor-pointer" onClick={onClose}>
                            <FaTimes
                                className="cursor-pointer text-gray-400 hover:text-gray-500"
                                size={18}
                            />
                        </span>
                    </div>

                    {serverError && (
                        <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 sm:px-4 sm:py-3 rounded mt-3 mb-3 sm:mb-4 text-sm sm:text-base">
                            {serverError}
                        </div>
                    )}

                    <div className="mt-3 sm:mt-4">
                        <p className="mb-3 sm:mb-4 text-sm sm:text-base">
                            Set a new password for <strong>{practitionerName}</strong>
                        </p>

                        <Input
                            labelText="New Password"
                            labelClass="block text-sm font-medium text-gray-700"
                            name="newPassword"
                            type="password"
                            placeholder="Enter New Password"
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

                        <Input
                            labelText="Confirm Password"
                            labelClass="block text-sm font-medium text-gray-700 mt-3 sm:mt-4"
                            name="confirmPassword"
                            type="password"
                            placeholder="Confirm Password"
                            className="block w-full p-2 rounded-md border-gray-300 text-sm sm:text-base"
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
                    </div>

                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mt-4 sm:mt-6 justify-end">
                        <Button
                            type="button"
                            className="text-[#1E2129] bg-[#F1F1F4] cursor-pointer py-2 sm:py-[10px] px-4 text-sm sm:text-base hover:bg-[#c1c1c2] w-full sm:w-auto"
                            onClick={onClose}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-2 sm:py-[10px] px-4 text-sm sm:text-base w-full sm:w-auto"
                            disabled={isSubmitting || !formik.isValid}
                        >
                            {isSubmitting
                                ? "Processing..."
                                : "Reset Password"}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default ResetPractitionerPasswordModal;