import { CrisisAlertData } from "@data/data";
import { CrisiAlertRightIcon } from "@svg";

const ClinicianCard = () => {
  return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[515px] flex flex-col">
      <div className="flex justify-between pb-2">
        <h2 className="text-lg font-semibold">Clinicians</h2>
      </div>

      {/* Scrollable content container */}
      <div className="overflow-auto flex-1">
        {CrisisAlertData?.map((alert, index) => (
          <div key={index}>
            <div className="flex items-center justify-between gap-2 border-t-[0.5px] border-[#111827]/10">
              <div className="flex items-center gap-2 py-4">
                <img
                  src={alert?.profileImage}
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <div>
                  <p className="font-medium mb-0">{alert?.name}</p>
                  <span className="text-sm text-gray-500">{alert?.email}</span>
                </div>
              </div>

              <CrisiAlertRightIcon />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClinicianCard;