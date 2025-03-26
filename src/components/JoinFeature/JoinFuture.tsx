import { Button } from "@components/common";
import future_img from "@assets/Images/future_img.jpg";

interface JoinFutureProps {
  heading?: string;
  paragraph?: string;
}

const JoinFuture: React.FC<JoinFutureProps> = ({ heading, paragraph }) => {
  return (
<div className="px-20 pt-12">
  <div
    className="w-full h-[600px] bg-cover bg-center rounded-3xl"
    style={{ backgroundImage: `url(${future_img})` }}
  >
    <div className="flex flex-col items-center justify-center h-full text-white text-3xl font-bold w-full p-12 sm:w-[60%] md:w-[50%] lg:w-[42%]">
      <p className="font-bold text-[32px] text-[#FFFFFF] px-11">{heading}</p>
      <p className="text-[16px] font-normal text-white mt-5 text-center sm:text-left px-11">
        {paragraph}
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-4 pr-52">
        <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-[165px] h-[53px] cursor-pointer">
          Get Started
        </Button>
        <Button className="border border-white bg-transparent hover:bg-transparent text-white px-6 py-3 rounded-lg font-semibold text-[18px] w-[165px] h-[53px] cursor-pointer">
          Learn More
        </Button>
      </div>
    </div>
  </div>
</div>

  );
};

export default JoinFuture;
