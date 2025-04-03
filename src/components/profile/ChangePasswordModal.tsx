import React, { useState } from "react";
import { Button, Input } from "@components/common";
import { FaTimes } from "react-icons/fa";

type ChangePasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  heading?: string;
};

type PasswordFormData = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  heading = "",
}) => {
  const [passwordData, setPasswordData] = useState<PasswordFormData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordErrors, setPasswordErrors] = useState<
    Partial<PasswordFormData>
  >({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validatePasswords = () => {
    const errors: Partial<PasswordFormData> = {};

    if (!passwordData.currentPassword) {
      errors.currentPassword = "Current password is required";
    }

    if (!passwordData.newPassword) {
      errors.newPassword = "New password is required";
    } else if (passwordData.newPassword.length < 8) {
      errors.newPassword = "Password must be at least 8 characters";
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validatePasswords()) {
      console.log("Password change submitted");

      onClose();
    }
  };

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
        onSubmit={handleSubmit}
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
            value={passwordData.currentPassword}
            onChange={handleInputChange}
            placeholder="Enter Current Password"
            className="block w-full p-2 rounded-md border-gray-300"
            error={passwordErrors.currentPassword}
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
              value={passwordData.newPassword}
              onChange={handleInputChange}
              placeholder="Create New Password"
              className="block w-full p-2 rounded-md border-gray-300"
              error={passwordErrors.newPassword}
              required
            />
          </div>

          <div className="w-[50%]">
            <Input
              labelText="Confirm Password"
              labelClass="block text-sm font-medium text-gray-700"
              name="confirmPassword"
              type="password"
              value={passwordData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirm Password"
              className="block w-full p-2 rounded-md border-gray-300"
              error={passwordErrors.confirmPassword}
              required
            />
          </div>
        </div>

        <div className="flex space-x-2 justify-end mt-4">
          <Button
            type="submit"
            className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
          >
            Update Password
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChangePasswordModal;
