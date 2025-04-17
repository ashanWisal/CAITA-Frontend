import { Button } from "@components/common";
import future_img from "@assets/Images/future_img.jpg";
import { useNavigate } from "react-router";
import { ROUTE_ABOUT, ROUTE_SIGNUP } from "@routes/Constants";

interface JoinFutureProps {
  heading?: string;
  paragraph?: string;
}

const JoinFuture: React.FC<JoinFutureProps> = ({ heading, paragraph }) => {
  const navigate = useNavigate();
  return (
    <div className="px-4 sm:px-12 md:px-20 md:pt-12">
      <div
        className="w-full h-[400px] sm:h-[500px] md:h-[600px] bg-cover bg-center rounded-3xl"
        style={{ backgroundImage: `url(${future_img})` }}
      >
        <div className="flex flex-col items-center sm:items-start justify-center h-full text-white text-3xl font-bold w-full p-6 sm:p-12 sm:w-[60%] md:w-[50%] lg:w-[42%]">
          <p className="font-bold text-[15px] sm:text-[32px] md:text-[32px] text-[#FFFFFF] text-center sm:text-left pr-6 sm:pr-11">
            {heading}
          </p>
          <p className="text-[14px] sm:text-[16px] font-normal text-white mt-4 text-center sm:text-left pr-6 sm:pr-20">
            {paragraph}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center sm:justify-start">
            <Button
              className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-full sm:w-[165px] h-auto cursor-pointer"
              onClick={() => navigate(ROUTE_SIGNUP)}
            >
              Get Started
            </Button>
            <Button
              className="border border-white bg-transparent hover:bg-transparent text-white px-6 py-3 rounded-lg font-semibold text-[18px] w-full sm:w-[165px] h-auto cursor-pointer"
              onClick={() => navigate(ROUTE_ABOUT)}
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinFuture;
