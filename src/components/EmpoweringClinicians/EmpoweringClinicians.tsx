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
  layoutType: "homepage";
}

const EmpoweringClinicians: FC<EmpoweringProps> = ({
  features,
  heading,
  subheading,
  layoutType,
}) => {
 
  const gridLayout =
    layoutType === "homepage"
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" 
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"; 

  return (
    <div className="flex flex-col items-center justify-center md:py-10 ">
 
      <p className="text-lg sm:text-3xl font-bold text-center md:mb-4 text-[#474747]">
        {heading}
      </p>
      
  
      <p className="text-[#474747] text-[16px] sm:text-[18px] font-normal mb-5 md:mb-11 w-full sm:w-[70%] md:w-[60%] lg:w-[50%] text-center px-5">
        {subheading}
      </p>

 
      <div className={`grid ${gridLayout} gap-6 w-full px-4 sm:px-8 lg:px-16`}>
        {features.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-md rounded-[16px] p-8 text-center bg-white relative overflow-hidden"
          >
        
            <div className="mb-4">
              <Image src={feature?.icon} alt="icons" className="mx-auto" />
            </div>
         
            <h3 className="text-xl sm:text-xl font-semibold mb-2 px-4 sm:px-16">
              {feature?.title}
            </h3>
            
            <p className="text-[#474747] text-[14px] sm:text-[16px] px-4">
              {feature?.description}
            </p>
         
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmpoweringClinicians;
