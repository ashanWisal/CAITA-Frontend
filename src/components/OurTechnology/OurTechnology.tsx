import { Image } from "@components/common/Image";
import artificial_seting from "@assets/Images/artificial_seting.svg"
import security from "@assets/Images/security.svg"
import realtime from "@assets/Images/realtime.svg"


interface TherapeuticJourneyProps {
    heading?: string;
    paragraph?: string;
    paragraphTwo?: string;
    paragraphThree?: string;
    image?: string;
  }
  
  const TherapeuticJourney: React.FC<TherapeuticJourneyProps> = ({
    heading,
    paragraph,
    image,
    paragraphTwo,
  }) => {
    return (
        <div className="flex flex-col md:flex-row-reverse items-center p-0 rounded-lg px-20 pt-24">
        <div className="w-1/2 bg-[#F6EFFB] rounded-r-xl px-10 h-[650px] flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-[#111827] mb-4 w-[100%]">
            {heading}
          </h2>
          <p className="text-[#474747] text-base font-normal w-[78%]">
            {paragraph}
          </p>
          <p className="text-[#474747] text-base font-normal w-[78%] mt-3 mb-3">
            {paragraphTwo}
          </p>
          {/* <p className="text-[#474747] text-base font-normal w-[70%]">
            {paragraphThree}
          </p> */}
          <div className="flex gap-4">
          <Image src={artificial_seting} alt="ailogo" className="w-[24px]"/>
            <p className="text-[16px] font-normal text-[#474747]">Advance AI</p>
            
          </div>
          <div className="flex gap-4 my-3">
          <Image src={security} alt="ailogo" className="w-[24px]"/>
            <p className="text-[16px] font-normal text-[#474747]">Enterprise Security</p>
            
          </div>
          <div className="flex gap-4">
          <Image src={realtime} alt="ailogo" className="w-[24px]"/>
            <p className="text-[16px] font-normal text-[#474747]">Real-time Analytics</p>
            
          </div>
        </div>
  
        <div className="w-1/2">
          <img
            src={image}
            alt="Therapeutic Journey"
            className="rounded-l-xl object-cover w-full h-[650px]"
          />
        </div>
      </div>
    );
  };
  
  export default TherapeuticJourney;
  