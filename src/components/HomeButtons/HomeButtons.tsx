import { Button } from "@components/common";
import { ROUTE_ABOUT, ROUTE_SIGNUP } from "@routes/Constants";
import { useNavigate } from "react-router";

interface HomeButtonsProps {
  primaryButtonText?: string;
  secondaryButtonText?: string;
}

const HomeButtons: React.FC<HomeButtonsProps> = ({
  primaryButtonText,
  secondaryButtonText,
}) => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white px-6 py-3 rounded-lg font-semibold text-[18px] sm:w-[232px] sm:h-[53px] w-full h-[50px] cursor-pointer"
        onClick={() => navigate(ROUTE_SIGNUP)}
      >
        {primaryButtonText}
      </Button>
      <Button
        className="border border-[#1E3A8A] text-[#1E3A8A] px-6 py-3 rounded-lg font-semibold bg-white hover:bg-[white] text-[18px] sm:w-[245px] sm:h-[53px] w-full h-[50px] cursor-pointer"
        onClick={() => navigate(ROUTE_ABOUT)}
      >
        {secondaryButtonText}
      </Button>
    </div>
  );
};

export default HomeButtons;
