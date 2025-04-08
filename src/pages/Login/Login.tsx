import { useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router";
import { FiEyeOff } from "react-icons/fi";
import { BsEye } from "react-icons/bs";
import Input from "@components/common/Input/Input";
import { Button } from "@components/common";
import { LoginDto } from "@dto/Login.dto";
import { ROUTE_DASHBOARD, ROUTE_HOME } from "@routes/Constants";
import LoginFormFlower from "@assets/Images/LoginRightFlower.png";
import Logo from "@assets/Images/CAITA_logo.svg";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const form = useFormik({
    initialValues: new LoginDto(),
    validationSchema: LoginDto.yupSchema(),
    onSubmit: async (values) => {
      values.email = values.email?.toLowerCase();
      console.log(values, "Email and Password");
      navigate(ROUTE_DASHBOARD);
    },
  });

  return (
    <>
      <div className="absolute top-4 left-4 sm:top-8 sm:left-10">
        <div>
          <img
            src={Logo}
            alt="CAITA Logo"
            className="h-8 sm:h-10 cursor-pointer"
            onClick={() => navigate(ROUTE_HOME)}
          />
          <p className="text-center text-[#111827] text-xs sm:text-sm font-normal">
            by thinkaita llc
          </p>
        </div>
      </div>
      

      <div className="flex flex-col md:flex-row h-screen">
        <div className="w-full md:w-1/2 flex flex-col justify-center bg-white p-4 sm:p-6 md:p-10">
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-red-600 font-bold text-2xl sm:text-3xl md:text-4xl mt-16 sm:mt-24 md:mt-32 lg:mt-48 ml-4 sm:ml-8 md:ml-12 lg:ml-20">
            Welcome!
          </h1>

          <div className="w-full">
            <div className=" sm:mx-8 md:mx-10 lg:mx-14 py-4 sm:py-6 md:py-8 lg:py-10">
              <form
                onSubmit={form.handleSubmit}
                className="max-w-8xl mx-[3%] sm:mx-[4%] md:mx-[5%] lg:mx-[6%]"
              >
                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  <Input
                    labelText="Email"
                    name="email"
                    placeholder="Enter Email"
                    type="email"
                    formik={form}
                  />
                  <div className="flex relative">
                    <Input
                      labelText="Password"
                      name="password"
                      formik={form}
                      placeholder="Enter Password"
                      type={showPassword ? "text" : "password"}
                    />
                    <p
                      className="absolute right-3 top-[55%] transform -translate-y-1/2 text-gray-500 cursor-pointer mt-2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FiEyeOff size={18} className="sm:text-lg md:text-xl" />
                      ) : (
                        <BsEye size={18} className="sm:text-lg md:text-xl" />
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-3 sm:mt-4">
                  <Button
                    type="submit"
                    className="cursor-pointer bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full rounded-lg text-white p-3 sm:p-4 hover:opacity-90 transition duration-200 text-sm sm:text-base"
                  >
                    Login
                  </Button>
                </div>

                <div className="mt-3 sm:mt-4 text-center">
                  <a
                    href="/forgot-password"
                    className="font-normal text-sm sm:text-base md:text-[16px] text-[#111827]"
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="mt-3 sm:mt-4 text-center">
                  <span className="text-xs sm:text-sm">
                    Don't have an account?{" "}
                    <a
                      href="/signup"
                      className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer font-normal text-xs sm:text-sm md:text-[16px]"
                    >
                      Register Now
                    </a>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="hidden md:block md:w-1/2">
          <img
            src={LoginFormFlower}
            alt="Login Flower"
            className="w-full h-screen object-fill rounded-l-3xl"
          />
        </div>
      </div>
    </>
  );
};

export default Login;
