import { Image } from "@components/common/Image";
interface Feature {
  icon?: string;
  title?: string;
  description?: string;
  subheading?: string;
  descriptionOne?: string;
}

interface ClientSupportProps {
  newData: Feature[];
  heading?: string;
  subheading?: string;
}

const ClientSupport: React.FC<ClientSupportProps> = ({
  newData,
  heading,
  subheading,
}) => {
  return (
    <div className="flex flex-col items-center justify-center  ">
      <h2 className="text-2xl font-bold text-center mb-6">{heading}</h2>
      <p className="text-[16px] font-normal text-center mb-6 w-[48%]">
        {subheading}
      </p>
      {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-20">
        {newData.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-md rounded-lg p-8 text-center bg-white relative overflow-hidden"
          >
            <div className="text-4xl mb-4">
              <Image src={feature?.icon || "/default-icon.png"} alt="" className="mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature?.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{feature?.descriptionOne}</p>
            <p className="text-gray-600 text-sm">{feature?.description}</p>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div> */}
      <div className="flex flex-wrap justify-center gap-6 w-full px-20">
        {newData.map((feature, index) => (
          <div
            key={index}
            className="border border-gray-200 shadow-md rounded-lg p-8 text-center bg-white relative overflow-hidden w-[23.5%]"
          >
            <div className="text-4xl mb-4">
              <Image
                src={feature?.icon || "/default-icon.png"}
                alt=""
                className="mx-auto"
              />
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature?.title}</h3>
            <p className="text-gray-600 text-sm mb-3">
              {feature?.descriptionOne}
            </p>
            <p className="text-gray-600 text-sm">{feature?.description}</p>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientSupport;
