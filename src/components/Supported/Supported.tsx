import React from "react";

// Define types for the props
interface SupportedProps {
  mainHeading?: string;
  titleOne?: string;
  descriptionOne?: string;
  titleTwo?: string;
  descriptionTwo?: string;
  titleThree?: string;
  descriptionThree?: string;
}

const Supported: React.FC<SupportedProps> = ({
  mainHeading,
  titleOne,
  descriptionOne,
  titleTwo,
  descriptionTwo,
  titleThree,
  descriptionThree,
}) => {
  return (
    <div className="pt-24 pb-24 ">
      <p className="text-[#111827] font-bold text-[36px] flex justify-center">
        {mainHeading}
      </p>
      <div className="w-full flex justify-center gap-4 pt-11 bg-pink-">
        <div className="w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-[32px]">
          <p className="text-[#111827] font-semibold text-[20px]">{titleOne}</p>
          <p className="text-[#474747] font-normal text-[16px] mt-2">
            {descriptionOne}
          </p>
        </div>
        <div className="w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-[32px]">
          <p className="text-[#111827] font-semibold text-[20px]">{titleTwo}</p>
          <p className="text-[#474747] font-normal text-[16px] mt-2 ">
            {descriptionTwo}
          </p>
        </div>
        <div className="w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-[32px]">
          <p className="text-[#111827] font-semibold text-[20px]">
            {titleThree}
          </p>
          <p className="text-[#474747] font-normal text-[16px] mt-2 ">
            {descriptionThree}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Supported;
