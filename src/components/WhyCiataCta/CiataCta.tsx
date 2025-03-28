import { Button } from "@components/common";
import future_img from "@assets/Images/future_img.jpg";

interface WhyCiataCTAProp {
  heading?: string;
  paragraph?: string;
}

const WhyCiataCTA: React.FC<WhyCiataCTAProp> = ({ heading, paragraph }) => {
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
      <div className="mt-6 flex flex-col sm:flex-row gap-4  ">
        <Button className="bg-white hover:bg-white text-[#111827] px-6 py-5  w-[280px] rounded-lg font-semibold text-[13px] cursor-pointer">
         Ready to transform your practice?
        </Button>
        
      </div>
      <p className="text-[16px] font-normal text-white mt-5 sm:text-left text-start">
      Book a demo today and see CAITA in action.
            </p>
    </div>
  </div>
</div>

  );
};

export default WhyCiataCTA;
