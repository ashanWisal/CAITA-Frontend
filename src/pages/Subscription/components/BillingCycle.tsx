import React from 'react';
import { BillingCycle as BillingCycleEnum } from '../types/index.types';

interface BillingCycleProps {
    selected: BillingCycleEnum;
    onChange: (cycle: BillingCycleEnum) => void;
}

const BillingCycle: React.FC<BillingCycleProps> = ({ selected, onChange }) => {
    return (
        <div className="flex justify-center mb-6">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                    className={`px-4 py-2 rounded-lg transition-colors ${selected === BillingCycleEnum.MONTHLY
                            ? "bg-white shadow-sm text-purple-800 font-medium"
                            : "text-gray-700 hover:bg-gray-200"
                        }`}
                    onClick={() => onChange(BillingCycleEnum.MONTHLY)}
                >
                    Monthly
                </button>
                <button
                    className={`px-4 py-2 rounded-lg transition-colors ${selected === BillingCycleEnum.ANNUAL
                            ? "bg-white shadow-sm text-purple-800 font-medium"
                            : "text-gray-700 hover:bg-gray-200"
                        }`}
                    onClick={() => onChange(BillingCycleEnum.ANNUAL)}
                >
                    Annual (Save 1 Month)
                </button>
            </div>
        </div>
    );
};

export default BillingCycle;