import { NotificationIcon } from "@svg";

import { Toggle } from "@components/toggle";

import { RadioBtn } from "@components/radiubtn";
import { Header } from "@components/Header";
import { useState } from "react";


const NotificationsSettings = () => {

  const [isChecked,setIsChecked]=useState(false)
 

  return (
    <>
     <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Notification Settings"} />
      </div>
    <div className="p-6  mx-auto">
      <div className="flex justify-between items-center bg-white shadow-md rounded-xl p-4">
        <div className="flex items-center space-x-2">
          <span className="text-purple-600 text-lg">
            <NotificationIcon />
          </span>
          <h2 className="text-lg font-medium text-[#474747] ">Notifications</h2>
        </div>
        <div>
          <Toggle checked={isChecked}  onChange={(val)=>setIsChecked(val)}/>
        </div>
      </div>

      <div className="bg-white shadow-md rounded-xl p-6 mt-4">
        <h3 className="text-lg font-bold text-[#111827]">
          Notification Methods
        </h3>

        <div className="flex justify-between items-center mt-7">
          <p className="text-[#474747] textsm ">
            Email notifications for crisis alerts.
          </p>
          <div>
            <Toggle />
          </div>
        </div>

        <div className="flex justify-between items-center mt-4">
          <p className="text-[#474747]  ">SMS notifications.</p>
          <Toggle />
        </div>

        <h3 className="text-lg font-semibold my-4 mb-6">Alert Sensitivity</h3>
        <div className="flex flex-col space-y-6 mt-2">
          <RadioBtn />

          <p className="flex items-center space-x-2 text-sm">
            <RadioBtn />

            <span>Grouped daily summary</span>
          </p>
          <p className="flex items-center space-x-2">
            <RadioBtn />

            <span>None</span>
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default NotificationsSettings;
