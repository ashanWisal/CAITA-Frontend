import { Image } from "@components/common/Image";
 import white_logo from "@assets/Images/white_logo.svg";
import { Facebook, Insta, Twitter } from "@svg";
import { ROUTE_ABOUT, ROUTE_CONTACT_US, ROUTE_FEATURES, ROUTE_HOME, ROUTE_PRICING, ROUTE_WHY_CAITA } from "@routes/Constants";

const Footer = () => {
  return (
    <div className="bg-[#0A1435] text-white h-[479.5px] flex items-center justify-center text-center px-4 mt-32">
      <div className="max-w-4xl p-6 rounded-lg">
        <div className="flex justify-center">
          <Image src={white_logo} alt="white_logo" className="h-[50px] w-auto" />
          
        </div>
        <p className="text-center text-[#ffff] font-normal">by thinkaita llc</p>
        <p className="mt-7 text-[16px] text-gray-400 font-normal ">
          CAITA (Counseling AI Therapeutic Adjunct) provides intelligent support
          between therapy sessions, helping mental health professionals deliver
          better outcomes for their clients.
        </p>
        {/* <nav className="mt-4 flex justify-center space-x-6 text-[16px]">
          <a href="/">Home</a>
          <a href="/pricing">Pricing</a>
          <a href="">About</a>
          <a href="/features">Features</a>
          <a href="contactus">Contact Us</a>
        </nav> */}
          <nav className="mt-4 flex justify-center space-x-6 text-[16px]">
    <a href={ROUTE_HOME}>Home</a>
    <a href={ROUTE_ABOUT}>About ThinkAITA</a>
    <a href={ROUTE_PRICING}>Pricing</a>
    <a href={ROUTE_WHY_CAITA}>Why CAITA</a>
    <a href={ROUTE_FEATURES}>Features</a>
    <a href={ROUTE_CONTACT_US}>Contact Us</a>
  </nav>

        <div className="mt-4 flex justify-center space-x-11">
          <a href="">
            <Facebook />
          </a>
          <a href="">
            <Twitter />
          </a>
          <a href="">
            <Insta />
          </a>
        </div>
        <p className="mt-4 text-[15px] text-white">
          Copyright &copy; 2025 CAITA. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
