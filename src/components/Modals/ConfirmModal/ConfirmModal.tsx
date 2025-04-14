import React from 'react';
import { Button } from '@components/common';

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    cancelText = 'Cancel'
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-96">
                <div className="mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                </div>
                <div className="mb-6">
                    <p className="text-gray-600">{message}</p>
                </div>
                <div className="flex justify-end space-x-3">
                    <Button
                        variant="outline"
                        className="mr-2 border border-gray-300 text-gray-700 hover:bg-gray-100"
                        onClick={onClose}
                    >
                        {cancelText}
                    </Button>
                    <Button
                        variant="danger"
                        className="bg-red-500 text-white hover:bg-red-600"
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
};