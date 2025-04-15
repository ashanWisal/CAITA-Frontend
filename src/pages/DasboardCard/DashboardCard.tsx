import React from "react";
import { ArrowDownIcon, ArrowRiseIcon } from "@svg";

interface CardProps {
  label: string;
  value: number;
  percentage: number;
  iconSize?: number;
  valueSize?: number;
  labelSize?: string;
  loading?: boolean;
}

const DashboardCard: React.FC<CardProps> = ({
  label,
  value,
  percentage,
  loading = false,
}) => {
  const isPositive = percentage >= 0;

  if (loading) {
    return (
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl flex flex-col justify-between">
        <div>
          <span className="text-[#474747] text-[14px]">{label}</span>
          <div className="flex justify-between items-center">
            <div className="animate-pulse">
              <div className="h-8 w-24 bg-gray-200 rounded"></div>
            </div>
            <div className="animate-pulse">
              <div className="h-6 w-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl flex flex-col justify-between">
      <div>
        <span className="text-[#474747] text-[14px]">{label}</span>
        <div className="flex justify-between items-center">
          <p className="text-[30px]">{value.toLocaleString()}</p>
          <span
            className={`flex gap-2 items-center ${
              isPositive ? "text-green-500" : "text-red-500"
            }`}
          >
            {isPositive ? `+${percentage}%` : `-${Math.abs(percentage)}%`}
            {isPositive ? <ArrowRiseIcon /> : <ArrowDownIcon />}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
