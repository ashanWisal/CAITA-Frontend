import React from "react";

interface RadioBtnProps {
  name?: string;
  value?: string;
  checked?: boolean;
  onChange?: () => void;
  disabled?: boolean;
}

export const RadioButton: React.FC<RadioBtnProps> = ({
  name = "radioOption",
  value,
  checked = false,
  onChange,
  disabled = false,
}) => {
  return (
    <label className="flex items-center cursor-pointer">
      <input
        type="radio"
        className="hidden"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
      />
      <div
        className={`w-5 h-5 flex items-center justify-center rounded-full border ${
          checked
            ? "border-purple-600"
            : disabled
            ? "border-gray-300"
            : "border-gray-400"
        }`}
      >
        {checked && (
          <div
            className={`w-3 h-3 rounded-full ${
              disabled ? "bg-gray-400" : "bg-purple-600"
            }`}
          ></div>
        )}
      </div>
    </label>
  );
};
