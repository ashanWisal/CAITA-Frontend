import React from "react";

interface AddOnsProps {
  additionalClientAccounts: number;
  additionalPractitionerAccounts: number;
  onChangeClientAccounts: (value: number) => void;
  onChangePractitionerAccounts: (value: number) => void;
  isClientSelected?: boolean;
  isPractitionerSelected: boolean;
  onSelectClient: () => void;
  onSelectPractitioner: () => void;
}

const AddOns: React.FC<AddOnsProps> = ({
  additionalClientAccounts,
  additionalPractitionerAccounts,
  onChangeClientAccounts,
  onChangePractitionerAccounts,
  isClientSelected,
  isPractitionerSelected,
  onSelectClient,
  onSelectPractitioner,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Add-Ons
      </h2>

      <div className="flex flex-col md:flex-row gap-4 py-6">
        {/* Additional Client Accounts */}
        <div
          onClick={onSelectClient}
          className={`flex-1 p-6 rounded-lg cursor-pointer ${
            isClientSelected
              ? "bg-white border-2 !border-gradient-to-r from-[#6A0DAD] to-[#B22222]"
              : "bg-white border border-gray-200"
          }`}
        >
          <div className="text-center">
            <h3 className="text-4xl font-bold text-indigo-900">$5</h3>
            <p className="text-gray-600 mb-4">per user/monthly</p>

            <h4 className="text-xl font-bold text-gray-800 mb-2">
              Additional Client Accounts
            </h4>
            <p className="text-gray-600">
              Expand your client base beyond your plan's limit
            </p>

            <div className="flex items-center justify-center mt-4">
              <button
                onClick={() =>
                  onChangeClientAccounts(
                    Math.max(0, additionalClientAccounts - 1)
                  )
                }
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md text-xl font-medium"
                disabled={additionalClientAccounts === 0}
              >
                −
              </button>
              <div className="w-10 h-8 flex items-center justify-center border-t border-b border-gray-300">
                {additionalClientAccounts}
              </div>
              <button
                onClick={() =>
                  onChangeClientAccounts(additionalClientAccounts + 1)
                }
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md text-xl font-medium"
              >
                +
              </button>
            </div>

            {additionalClientAccounts > 0 && (
              <p className="mt-2 text-purple-700 font-medium">
                ${(additionalClientAccounts * 5).toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Additional Practitioner Accounts */}
        <div
  onClick={onSelectPractitioner}
  className={`flex-1 p-6 rounded-lg cursor-pointer ${
    isPractitionerSelected
      ? "bg-white border-2 !border-gradient-to-r from-[#6A0DAD] to-[#B22222]"
      : "bg-white border-2 !border-gradient-to-r from-[#6A0DAD] to-[#B22222]"
  }`}
>
  <div className="text-center">
    <h3 className="text-4xl font-bold text-indigo-900">$60</h3>
    <p className="text-gray-600 mb-4">per user/monthly</p>

    <h4 className="text-xl font-bold text-gray-800 mb-2">
      Additional Practitioner Accounts
    </h4>
    <p className="text-gray-600">
      Expand your team! Each additional practitioner unlocks 20 more client
      accounts for your practice
    </p>

    <div className="flex items-center justify-center mt-4">
      <button
        onClick={() =>
          onChangePractitionerAccounts(
            Math.max(0, additionalPractitionerAccounts - 1)
          )
        }
        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md text-xl font-medium"
        disabled={additionalPractitionerAccounts === 0}
      >
        −
      </button>
      <div className="w-10 h-8 flex items-center justify-center border-t border-b border-gray-300">
        {additionalPractitionerAccounts}
      </div>
      <button
        onClick={() =>
          onChangePractitionerAccounts(additionalPractitionerAccounts + 1)
        }
        className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md text-xl font-medium"
      >
        +
      </button>
    </div>

    {additionalPractitionerAccounts > 0 && (
      <p className="mt-2 text-purple-700 font-medium">
        ${(additionalPractitionerAccounts * 60).toFixed(2)}
      </p>
    )}
  </div>
</div>

      </div>
    </div>
  );
};

export default AddOns;
