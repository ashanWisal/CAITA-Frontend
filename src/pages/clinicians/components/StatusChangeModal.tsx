import React, { useState } from "react";
import { ClinicalDto } from "../dtos/Clinical.dto";
import { ClientStatus } from "../types/index.types";
import { toast } from "react-toastify";

interface StatusChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  clinician: ClinicalDto | null;
  onConfirm: (params: {
    _id: string;
    status: ClientStatus;
    reason_to_inactive?: string;
  }) => void;
  targetStatus: ClientStatus;
}

const StatusChangeModal: React.FC<StatusChangeModalProps> = ({
  isOpen,
  onClose,
  clinician,
  onConfirm,
  targetStatus,
}) => {
  const [reason, setReason] = useState("");

  if (!isOpen || !clinician) return null;

  const needsReason = targetStatus === ClientStatus.INACTIVE;

  const handleSubmit = () => {
    if (needsReason && !reason.trim()) {
      toast.error("Please provide a reason for deactivation");
      return;
    }

    onConfirm({
      _id: clinician._id!,
      status: targetStatus,
      ...(needsReason && { reason_to_inactive: reason }),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {targetStatus === ClientStatus.ACTIVE ? "Activate" : "Deactivate"}{" "}
          Clinician
        </h2>
        <p className="mb-4">
          Are you sure you want to{" "}
          {targetStatus === ClientStatus.ACTIVE ? "activate" : "deactivate"}{" "}
          {clinician.clinicianName}?
        </p>

        {needsReason && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason for deactivation <span className="text-red-500">*</span>
            </label>
            <textarea
              className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please provide a reason"
              required={needsReason}
            />
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className={`px-4 py-2 rounded-md text-white ${
              targetStatus === ClientStatus.ACTIVE
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
            onClick={handleSubmit}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusChangeModal;
