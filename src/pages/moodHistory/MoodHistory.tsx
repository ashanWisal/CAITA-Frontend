import React from "react";

const MoodHistory = () => {
  return (
    <div className="px-11">
      <div className="bg-white rounded-lg flex p-6 gap-11 items-center">
        <div className="w-[5%] font-semibold text-lg">
          <p>April</p>
          <p>21,</p>
          <p>2025</p>
        </div>
        <div className="item-center">
          <span className="bg-[#9c4e97] w-7 h-7 rounded-full block"></span>
        </div>
        <div className="w-1/2 justify-end text-xl items-">
          No mood recorded for this day
        </div>
      </div>
      <div className="bg-white rounded-lg flex p-6 gap-11 items-center mt-1 ">
        <div className="w-[5%] font-semibold text-lg">
          <p>April</p>
          <p>23,</p>
          <p>2025</p>
        </div>

        <div className="flex gap-5 items-center">
          {/* <div className="w-4 h-4 rounded-full bg-gradient-to-br from-orange-300 to-orange-500"></div> */}
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-300 to-orange-500"></div>
        </div>
        <div className="w-1/2 justify-end text-xl items-">
          I did greate Today
        </div>
      </div>
      <div className="bg-white rounded-lg flex p-6 gap-11 items-center mt-1 ">
        <div className="w-[5%] font-semibold text-lg">
          <p>April</p>
          <p>22,</p>
          <p>2025</p>
        </div>

        <div className="flex gap-5 items-center">
          <span className="bg-[#9c4e97] w-7 h-7 rounded-full block"></span>
        </div>
        <div className="w-1/2 justify-end text-xl items-">
          No mood recorded for this day
        </div>
      </div>

      <div className="bg-white rounded-lg flex p-6 gap-11 items-center mt-1 ">
        <div className="w-[5%] font-semibold text-lg">
          <p>April</p>
          <p>1,</p>
          <p>2025</p>
        </div>

        <div className="flex gap-5 items-center">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-300 to-orange-500"></div>
        </div>
        <div className="w-1/2 justify-end text-xl items-">
        Testing
        </div>
      </div>

      <div className="bg-white rounded-lg flex p-6 gap-11 items-center mt-1 ">
        <div className="w-[5%] font-semibold text-lg">
          <p>April</p>
          <p>22,</p>
          <p>2025</p>
        </div>

        <div className="flex gap-5 items-center">
          <span className="bg-[#9c4e97] w-7 h-7 rounded-full block"></span>
        </div>
        <div className="w-1/2 justify-end text-xl items-">
          i Had a greate Day to day
        </div>
      </div>
    </div>
  );
};

export default MoodHistory;
