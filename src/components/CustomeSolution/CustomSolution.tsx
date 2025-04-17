import { ROUTE_CONTACT_US } from "@routes/Constants";
import { useNavigate } from "react-router";

const CustomSolution = () => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-center mt-20">
      <div className="w-[1740px] h-[465px] bg-gradient-to-r from-pink-100 to-pink-100 rounded-2xl shadow-lg p-10 text-center flex flex-col items-center justify-center">
        <h2 className="text-[38px] font-bold text-[#111827]">
          Need a Custom Solution?
        </h2>
        <p className="text-[#474747] font-normal text-[16px] mt-2">
          Contact our team to discuss custom pricing for large practices with
          specialized needs.
        </p>
        <button
          className="mt-6 px-6 py-3 font-normal text-[18px] border border-pink-400 text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] rounded-lg hover:bg-pink-100 transition cursor-pointer"
          onClick={() => navigate(ROUTE_CONTACT_US)}
        >
          Contact Sales
        </button>
        <div className="mt-6">
          <p className="font-semibold text-[16px] text-[#111827]">
            Important Note
          </p>
          <p className="text-[#474747] text-[16px] font-normal mt-2">
            CAITA is designed to complement, not replace, professional mental
            health services. It serves as an adjunct tool to enhance the
            therapeutic process between sessions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CustomSolution;
