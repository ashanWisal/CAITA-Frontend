import { Image } from "@components/common/Image";
import artificial_seting from "@assets/Images/artificial_seting.svg";
import security from "@assets/Images/security.svg";
import realtime from "@assets/Images/realtime.svg";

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
    <div className="flex flex-col-reverse md:flex-row-reverse items-center px-4 sm:px-8 md:px-16 lg:px-20 pt-5 md:pt-16 lg:pt-24">
      <div className="w-full md:w-1/2 bg-[#F6EFFB] rounded-xl md:rounded-r-xl md:rounded-l-none px-6 sm:px-10 py-5 md:py-12 h-auto md:h-[650px] flex flex-col justify-center">
        <h2 className="text-lg sm:text-3xl md:text-4xl font-bold text-[#111827] mb-4">
          {heading}
        </h2>
        <p className="text-[#474747] text-base font-normal w-full md:w-[78%]">
          {paragraph}
        </p>
        <p className="text-[#474747] text-base font-normal mt-3 mb-3 w-full md:w-[78%]">
          {paragraphTwo}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <Image src={artificial_seting} alt="AI" className="w-5 h-5" />
          <p className="text-[16px] font-normal text-[#474747]">Advance AI</p>
        </div>
        <div className="flex items-center gap-3 my-3">
          <Image src={security} alt="Security" className="w-5 h-5" />
          <p className="text-[16px] font-normal text-[#474747]">
            Enterprise Security
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Image src={realtime} alt="Real-time" className="w-5 h-5" />
          <p className="text-[16px] font-normal text-[#474747]">
            Real-time Analytics
          </p>
        </div>
      </div>
      <div className="w-full md:w-1/2 h-[300px] sm:h-[400px] md:h-[650px]">
        <img
          src={image}
          alt="Therapeutic Journey"
          className="rounded-t-xl md:rounded-l-xl md:rounded-r-none object-cover w-full h-full"
        />
      </div>
    </div>
  );
};

export default TherapeuticJourney;
