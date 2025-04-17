import { Button } from "@components/common";
import future_img from "@assets/Images/future_img.jpg";

interface WhyCiataCTAProp {
  heading?: string;
  paragraph?: string;
}

const WhyCiataCTA: React.FC<WhyCiataCTAProp> = ({ heading, paragraph }) => {
  return (
    <div className="px-6 sm:px-10 lg:px-20 pt-12">
      <div
        className="w-full h-[400px] sm:h-[500px] lg:h-[600px] bg-cover bg-center rounded-3xl"
        style={{ backgroundImage: `url(${future_img})` }}
      >
        <div className="flex flex-col items-center justify-center h-full text-white text-2xl sm:text-3xl font-bold w-full p-6 sm:p-12 md:w-[60%] lg:w-[50%] xl:w-[42%]">
          <p className="font-bold text-[14px] md:text-[24px] sm:text-[32px] text-[#FFFFFF] px-4 md:px-6 sm:px-11">
            {heading}
          </p>
          <p className="text-[14px] sm:text-[16px] font-normal text-white mt-4 sm:mt-5 text-center sm:text-left px-6 sm:px-11">
            {paragraph}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full justify-center sm:justify-start md:ml-20">
            <Button className="bg-white hover:bg-white text-[#111827] px-6 py-3 sm:px-6 sm:py-5 w-[280px] rounded-lg font-semibold text-[13px] cursor-pointer">
              Ready to transform your practice?
            </Button>
          </div>
          <p className="text-[14px] sm:text-[16px] font-normal text-white mt-5 sm:text-left  px-6 sm:px-11  mr-5 md:mr-52">
            Book a demo today and see CAITA in action.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhyCiataCTA;
