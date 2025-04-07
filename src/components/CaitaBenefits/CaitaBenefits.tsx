import { Image } from "@components/common/Image";

interface Feature {
  icon?: string;
  title?: string;
  description?: string;
  subheading?: string;
  descriptionOne?: string;
  Pointone?: string;
  PointTwo?: string;
  PointThree?: string;
  PointFour?: string;
  Result?: string;
  ResultHeading?: string;
}

interface CaitaBenefitsProps {
  newData: Feature[];
  heading?: string;
  subheading?: string;
}

const CaitaBenefits: React.FC<CaitaBenefitsProps> = ({
  newData,
  heading,
  subheading,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full px-6 sm:px-8 md:px-16">
      <h2 className="md:ext-3xl mt-5 lg:mt-0 font-semibold text-center md:mb-6 w-full">
        {heading}
      </h2>
      <p className="text-base font-normal text-center mb-8 w-full max-w-4xl">
        {subheading}
      </p>

      <div className="flex flex-col justify-center items-center gap-8 sm:gap-6 md:gap-8 w-full max-w-6xl">
        {newData?.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-lg rounded-xl p-4 md:p-8 text-center bg-white relative overflow-hidden w-full sm:w-11/12 md:w-4/5"
          >
            <div className="text-5xl mb-4">
              <Image
                src={feature?.icon || "/default-icon.png"}
                alt=""
                className="mx-auto"
              />
            </div>
            <div className="text-left space-y-2">
              <h3 className="text-sm sm:text-xl font-semibold">
                {feature?.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature?.description}</p>
              <p className="text-gray-600 text-sm">{feature?.Pointone}</p>
              <p className="text-gray-600 text-sm">{feature?.PointTwo}</p>
              <p className="text-gray-600 text-sm">{feature?.PointThree}</p>
              <p className="text-gray-600 text-sm">{feature?.PointFour}</p>

              <div className="flex flex-wrap gap-1 text-sm mt-2">
                <p className="text-gray-600 font-bold">
                  {feature?.ResultHeading}
                </p>
                <p className="text-gray-600">{feature?.Result}</p>
              </div>
            </div>

            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaitaBenefits;
