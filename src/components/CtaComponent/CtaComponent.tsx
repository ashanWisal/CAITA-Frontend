import { Button } from "@components/common";
import future_img from "@assets/Images/future_img.jpg";
import { useLocation, useNavigate } from "react-router";
import { ROUTE_SIGNUP } from "@routes/Constants";

// Define the types for the props
interface CtaComponentProps {
  heading: string;
  paragraphOne: string;
  paragraphTwo: string;
}

const CtaComponent: React.FC<CtaComponentProps> = ({
  heading,
  paragraphOne,
  paragraphTwo,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="px-6 sm:px-10 lg:px-20 pt-12">
      <div
        className="w-full h-[400px] sm:h-[500px] lg:h-[600px] bg-cover bg-center rounded-3xl"
        style={{ backgroundImage: `url(${future_img})` }}
      >
        <div className="flex flex-col items-center sm:items-start justify-center h-full text-white text-2xl sm:text-3xl font-bold w-full p-6 sm:p-12 md:w-[60%] lg:w-[50%] xl:w-[38%] ml-0 sm:ml-20">
          <p className="font-bold text-[24px] sm:text-[32px] text-[#FFFFFF] sm:pr-0 pr-0 sm:pl-11 px-6">
            {heading}
          </p>
          <p className="text-[14px] sm:text-[16px] font-normal text-white mt-4 sm:mt-5 text-center sm:text-left px-6 sm:px-11">
            {paragraphOne}
          </p>
          
          {location.pathname === "/pricing" && (
            <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:pr-0 pr-0">
              <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-[165px] h-[53px] cursor-pointer">
                Get Started
              </Button>
            </div>
          )}

          {location.pathname === "/features" && (
            <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:pr-0 md:pl-11">
              <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-[232px] h-[53px] cursor-pointer">
                Start Your Free Trial
              </Button>
            </div>
          )}

          <p className="text-[14px] sm:text-[16px] font-normal text-white mt-5 sm:text-left text-center px-6 sm:px-11">
            {paragraphTwo}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CtaComponent;
