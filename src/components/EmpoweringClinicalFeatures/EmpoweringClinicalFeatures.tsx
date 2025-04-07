import { FC } from "react";
import { Image } from "@components/common/Image";

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface EmpoweringProps {
  features: Feature[];
  heading: string;
  subheading: string;
  layoutType: "homepage" | "features";
}

const EmpoweringClinicalFeatures: FC<EmpoweringProps> = ({
  features,
  heading,
  subheading,
}) => {
  return (
    <div className="flex flex-col items-center justify-center md:py-10">
      <p className="text-2xl font-bold text-center mb-4 text-[#474747]">
        {heading}
      </p>
      <p className="text-[#474747] text-[18px] font-normal mb-11">
        {subheading}
      </p>
        {/* <div
        className={`grid ${gridLayout} flex flex-wrap items-center justify-center gap-6 w-full px-4 sm:px-8 lg:px-16`}
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className={`border border-gray-200 shadow-md rounded-[16px] p-8 text-center bg-white relative overflow-hidden ${
              index === features.length - 1
                ? "col-span-full max-w-[33%] mx-auto"
                : ""
            }`}
          >
            <div className="mb-4">
              <Image src={feature?.icon} alt="icons" className="mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature?.title}</h3>
            <p className="text-[#474747] text-[16px] px-4 ">
              {feature?.description}
            </p>
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div> */}

      {/* Features Grid */}
      <div className="flex flex-wrap items-center justify-center gap-6 w-full px-4 sm:px-8 lg:px-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-md rounded-[16px] p-8 text-center bg-white relative overflow-hidden h-[234px] sm:w-11/12 md:w-5/12 lg:w-1/4"
          >
            <div className="mb-4">
              <Image src={feature?.icon} alt="icons" className="mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature?.title}</h3>
            <p className="text-[#474747] text-[16px] px-4">
              {feature?.description}
            </p>
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmpoweringClinicalFeatures;
