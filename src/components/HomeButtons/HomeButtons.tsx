import { Button } from "@components/common";

interface HomeButtonsProps {
  primaryButtonText?: string;
  secondaryButtonText?: string;
}

const HomeButtons: React.FC<HomeButtonsProps> = ({
  primaryButtonText,
  secondaryButtonText,
}) => {
  return (
    <div className=" flex flex-col sm:flex-row gap-4  justify-center">
    <Button className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white px-6 py-3 rounded-lg font-semibold text-[18px] w-[232px] h-[53px] cursor-pointer">
      {primaryButtonText}
    </Button>
    <Button className="border border-[#1E3A8A] text-[#1E3A8A] px-6 py-3 rounded-lg font-semibold bg-white hover:bg-[white] text-[18px] w-[245px] h-[53px] cursor-pointer">
      {secondaryButtonText}
    </Button>
  </div>
 
  );
};

export default HomeButtons;
