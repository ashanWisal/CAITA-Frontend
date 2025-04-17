import React from "react";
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
    <div className="pt-5 md:pt-24 md:pb-24">
      <p className="text-[#111827] font-bold text-[18px] sm:text-[30px] md:text-[36px] flex justify-center">
        {mainHeading}
      </p>
      <div className="w-full flex flex-col md:flex-row justify-center gap-4  pt-5 md:pt-11 px-4 md:px-0">
        <div className="w-full sm:w-[45%] md:w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-6 sm:p-8 md:p-[32px]">
          <p className="text-[#111827] font-semibold text-[18px] sm:text-[20px]">
            {titleOne}
          </p>
          <p className="text-[#474747] font-normal text-[14px] sm:text-[16px] mt-2">
            {descriptionOne}
          </p>
        </div>
        <div className="w-full sm:w-[45%] md:w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-6 sm:p-8 md:p-[32px]">
          <p className="text-[#111827] font-semibold text-[18px] sm:text-[20px]">
            {titleTwo}
          </p>
          <p className="text-[#474747] font-normal text-[14px] sm:text-[16px] mt-2">
            {descriptionTwo}
          </p>
        </div>
        <div className="w-full sm:w-[45%] md:w-[22%] bg-[#F6EFFB] rounded-[16px] text-center p-6 sm:p-8 md:p-[32px]">
          <p className="text-[#111827] font-semibold text-[18px] sm:text-[20px]">
            {titleThree}
          </p>
          <p className="text-[#474747] font-normal text-[14px] sm:text-[16px] mt-2">
            {descriptionThree}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Supported;
