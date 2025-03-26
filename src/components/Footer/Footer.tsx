import { Image } from "@components/common/Image";
 import white_logo from "@assets/Images/white_logo.svg";
import { Facebook, Insta, Twitter } from "@svg";

const Footer = () => {
  return (
    <div className="bg-[#0A1435] text-white h-[479.5px] flex items-center justify-center text-center px-4 mt-32">
      <div className="max-w-4xl p-6 rounded-lg">
        <div className="flex justify-center">
          <Image src={white_logo} alt="white_logo" className="h-[50px] w-auto" />
        </div>
        <p className="mt-11 text-[16px] text-gray-400 font-normal ">
          CAITA (Counseling AI Therapeutic Adjunct) provides intelligent support
          between therapy sessions, helping mental health professionals deliver
          better outcomes for their clients.
        </p>
        <nav className="mt-4 flex justify-center space-x-6 text-[16px]">
          <a href="#">Home</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Contact Us</a>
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
