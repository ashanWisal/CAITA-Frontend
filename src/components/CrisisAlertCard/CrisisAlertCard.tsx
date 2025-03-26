 import { CrisisAlertData } from "@data/data";
import { CrisiAlertRightIcon, CrisisAlertsIcon } from "@svg";
 
const CrisisAlertCard = () => {
  return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl">
      <div className="flex justify-between pb-2">
        <h2>Crisis Alerts</h2>
        <CrisisAlertsIcon color={"#B22222"} />
      </div>

       {CrisisAlertData?.map((alert, index) => (
        <div key={index}>
          <div className="flex items-center justify-between gap-2 border-t-[0.5px] border-[#111827]/10">
            <div className="flex items-center gap-2 pt-2">
              <img
                src={alert?.profileImage}
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
              <div>
                <p className="font-medium mb-0">{alert?.name}</p>
                <span className="text-sm text-gray-500">{alert?.timestamp}</span>
              </div>
            </div>

            <CrisiAlertRightIcon />
          </div>

          <div>
            <p className="bg-[#B222220A] text-[#B22222] text-[14px] p-2 rounded-[6px] mb-[14px]">
              {alert?.message}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CrisisAlertCard;
