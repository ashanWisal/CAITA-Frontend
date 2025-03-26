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
  const navigate=useNavigate();
  return (
    <div>
      <div className="px-20 pt-12">
        <div
          className="w-full h-[600px] bg-cover bg-center rounded-3xl"
          style={{ backgroundImage: `url(${future_img})` }}
        >
          <div className="flex flex-col items-start justify-center h-full text-white text-3xl font-bold w-full p-12 sm:w-[60%] md:w-[50%] lg:w-[38%] ml-20">
            <p className="font-bold text-[32px] text-[#FFFFFF] sm:pr-0 pr-60">
              {heading}
            </p>
            <p className="text-[16px] font-normal text-white mt-5 sm:text-left text-center">
              {paragraphOne}
            </p>
          {
            location.pathname ==="/pricing" && (
              <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:pr-0 pr-96">
              <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-[165px] h-[53px] cursor-pointer" onClick={() => navigate(ROUTE_SIGNUP)}>
                Get Started
              </Button>
            </div>
            )
          }

            {location.pathname === "/features" && (
              <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:pr-0 pr-96">
                <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 rounded-lg font-semibold text-[18px] w-[232px] h-[53px] cursor-pointer" onClick={() => navigate(ROUTE_SIGNUP)} >
                  Start Your Free Trial
                </Button>
              </div>
            )}

            <p className="text-[16px] font-normal text-white mt-5 sm:text-left text-center">
              {paragraphTwo}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CtaComponent;
