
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
  paragraphThree
}) => {
  return (
    <div className="flex flex-col md:flex-row items-center p-0 rounded-lg px-20 pt-24 ">
      <div className="w-1/2 bg-[#F6EFFB] rounded-l-xl p-16 h-[650px] flex flex-col justify-center">
        <h2 className="text-4xl font-bold text-[#111827] mb-4 w-[60%]">
          {heading}
        </h2>
        <p className="text-[#474747] text-base font-normal w-[70%]">
          {paragraph}
        </p>
        <p className="text-[#474747] text-base font-normal w-[70%] mt-3 mb-3">
          {paragraphTwo}
        </p>
        <p className="text-[#474747] text-base font-normal w-[70%]">
          {paragraphThree}
        </p>
      </div>

      <div className="w-1/2">
        <img
          src={image}
          alt="Therapeutic Journey"
          className="rounded-r-xl object-cover w-full h-[650px]"
        />
      </div>
    </div>
  );
};

export default TherapeuticJourney;
