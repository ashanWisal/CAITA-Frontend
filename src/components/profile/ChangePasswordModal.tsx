import React from "react";
import { Button, Input } from "@components/common";
import { FaTimes } from "react-icons/fa";
import { useFormik } from "formik";
import { ChangePasswordDto } from "@dto/ChangePassword.dto";

type ChangePasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  heading?: string;
};

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  heading = "",
}) => {
  const formik = useFormik({
    initialValues: new ChangePasswordDto(),
    validationSchema: ChangePasswordDto.yupSchema(),
    onSubmit: (values) => {
      console.log("Password change submitted:", values);
      onClose();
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
        className="bg-white p-8 pt-2 rounded-lg w-[840px] max-w-full"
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

        <div className="grid grid-cols-1 gap-4 my-5">
          <Input
            labelText="Current Password"
            labelClass="block text-sm font-medium text-gray-700"
            name="currentPassword"
            type="password"
            placeholder="Enter Current Password"
            className="block w-full p-2 rounded-md border-gray-300"
            formik={formik}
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
              formik={formik}
              required
            />
          </div>

          <div className="w-[50%]">
            <Input
              labelText="Confirm Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              className="block w-full p-2 rounded-md border-gray-300"
              formik={formik}
              required
            />
          </div>
        </div>

        <div className="flex space-x-2 justify-end mt-4">
          <Button
            type="submit"
            className={`text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] py-[10px] ${
              !formik.isValid ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
            disabled={!formik.isValid || formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Updating...' : 'Update Password'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordModal;
