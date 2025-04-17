import white_logo from "@assets/Images/white_logo.svg";
import { Image } from "@components/common/Image";
import {
  ROUTE_ABOUT,
  ROUTE_CONTACT_US,
  ROUTE_FEATURES,
  ROUTE_HOME,
  ROUTE_PRICING,
  ROUTE_WHY_CAITA,
} from "@routes/Constants";
import { Facebook, Insta, Twitter } from "@svg";

const Footer = () => {
  return (
    <div className="bg-[#0A1435] text-white py-12 px-4 mt-5 md:mt-32">
      <div className="max-w-4xl mx-auto p-6 rounded-lg">
        <div className="flex justify-center mb-4">
          <a href={ROUTE_HOME}>
            <Image
              src={white_logo}
              alt="white_logo"
              className="h-[50px] w-auto"
            />
          </a>
        </div>

        <p className="text-center text-[#ffff] font-normal mb-4 ">
          by thinkaita llc
        </p>

        <p className="text-center text-gray-400 text-[16px] sm:text-[18px] font-normal mb-6 px-4 sm:px-0">
          CAITA (Counseling AI Therapeutic Adjunct) provides intelligent support
          between therapy sessions, helping mental health professionals deliver
          better outcomes for their clients.
        </p>

        <nav className="mt-4 flex flex-wrap justify-center space-x-6 text-[16px] sm:text-[18px]">
          <a href={ROUTE_HOME} className="mb-2 sm:mb-0">
            Home
          </a>
          <a href={ROUTE_ABOUT} className="mb-2 sm:mb-0">
            About ThinkAITA
          </a>
          <a href={ROUTE_PRICING} className="mb-2 sm:mb-0">
            Pricing
          </a>
          <a href={ROUTE_WHY_CAITA} className="mb-2 sm:mb-0">
            Why CAITA
          </a>
          <a href={ROUTE_FEATURES} className="mb-2 sm:mb-0">
            Features
          </a>
          <a href={ROUTE_CONTACT_US} className="mb-2 sm:mb-0">
            Contact Us
          </a>
        </nav>

        <div className="mt-6 flex justify-center gap-6">
          <a href="" className="text-white">
            <Facebook />
          </a>
          <a href="" className="text-white">
            <Twitter />
          </a>
          <a href="" className="text-white">
            <Insta />
          </a>
        </div>

        <p className="mt-6 text-center text-[15px] sm:text-[16px] text-white">
          Copyright &copy; 2025 CAITA. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
