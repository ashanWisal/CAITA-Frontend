import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";

import { updateLoader } from "@redux/slices/loaderSlice";
import { login } from "@redux/slices/userSlice";

import UserApi from "@api/userApi";
import LoginFormFlower from "@assets/Images/LoginRightFlower.png";
import Logo from "@assets/Images/CAITA_logo.svg";
import Input from "@components/common/Input/Input";
import { FiEyeOff } from "react-icons/fi";
import { BsEye } from "react-icons/bs";
import { LoginDto } from "@dto/Login.dto";
import { Button } from "@components/common";
import { useNavigate } from "react-router";
import {
  ROUTE_CAITA_CHAT,
  ROUTE_DASHBOARD,
  ROUTE_HOME,
} from "@routes/Constants";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const api = new UserApi();
  const LoginUser = async (values: LoginDto) => {
    dispatch(updateLoader(true));
    const res = await api.Login(values);
    dispatch(updateLoader(false));
    return res;
  };

  const { mutateAsync } = useMutation({
    mutationFn: LoginUser,
    onSuccess: (res: any) => {
      toast.success("Login Successfully!");
      dispatch(login({ ...res }));
      navigate(ROUTE_DASHBOARD);
    },
    onError: (error:any) => {
      const errorMessage = error?.response?.data?.message || "Login failed";
      toast.error(errorMessage);
      dispatch(updateLoader(false));
      console.error("Login error:", error);
    },
  });

  const form = useFormik({
    initialValues: new LoginDto(),
    validationSchema: LoginDto.yupSchema(),
    onSubmit: async (values) => {
      values.email = values.email?.toLowerCase();
      await mutateAsync(values);
    },
  });

  return (
    <>
      {/* <div>
    <div className="absolute top-8 left-10  ">
        <div>
          <img
            src={Logo}
            alt="CAITA Logo"
            className="h-10 cursor-pointer"
            onClick={() => navigate(ROUTE_HOME)}
          />
          <p className="text-center text-[#111827] font-normal">
            by thinkaita llc
          </p>
        </div>
      </div>
      <div className="flex h-screen">
        <div className="w-1/2 flex flex-col justify-center  bg-white p-10">
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-red-600 font-bold text-4xl mt-48 ml-20">
            Welcome!
          </h1>

          <div className="w-full ">
            <div className="mx-14 py-10">
              <form onSubmit={form.handleSubmit} className="max-w-8xl mx-[6%]">
                <div className="grid grid-cols-1 gap-4">
                  <Input
                    labelText="Email"
                    name="email"
                    placeholder="Enter Email"
                    type="email"
                    formik={form}
                  />
                  <div className=" flex relative">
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
                        <FiEyeOff size={20} />
                      ) : (
                        <BsEye size={20} />
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Button
                    type="submit"
                    className="cursor-pointer bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full rounded-lg text-white p-4 hover:opacity-90 transition duration-200"
                  >
                    Login
                  </Button>
                </div>

                <div className="mt-4 text-center">
                  <a
                    href="/forgot-password"
                    className="font-normal text-[16px] text-[#111827]"
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-sm">
                    Don't have an account?{" "}
                    <a
                      href="/signup"
                      className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointerfont-normal text-[16px]"
                    >
                      Register Now
                    </a>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="w-1/2">
          <img
            src={LoginFormFlower}
            alt="Login Flower"
            className="w-full h-screen object-fill rounded-l-3xl"
          />
        </div>
      </div>
    </div> */}

      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Logo */}
        <div className="absolute top-8 left-6 sm:left-10">
          <div>
            <img
              src={Logo}
              alt="CAITA Logo"
              className="h-10 cursor-pointer"
              onClick={() => navigate(ROUTE_HOME)}
            />
            <p className="md:text-center text-[#111827] font-normal text-sm sm:text-base ml-1 md:ml-0 lg:ml-0">
              by thinkaita llc
            </p>
          </div>
        </div>

        {/* Left Section - Form */}
        <div className="w-full lg:w-1/2 flex flex-col mjustify-center bg-white p-6 sm:p-10">
          <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-800 to-red-600 font-bold text-3xl sm:text-4xl mt-20 sm:mt-48 md:text-center lg:text-left lg:ml-20 ml-1 md:ml-0 ">
            Welcome!
          </h1>

          <div className="w-full">
            <div className="py-6 sm:py-10 md:px-4 sm:px-10 lg:px-14">
              <form
                onSubmit={form.handleSubmit}
                className="max-w-2xl mx-auto lg:mx-[6%]"
              >
                <div className="grid grid-cols-1 gap-4">
                  <Input
                    labelText="Email"
                    name="email"
                    placeholder="Enter Email"
                    type="email"
                    formik={form}
                    className="ml-3 md:ml-0 lg:ml-0"
                  />
                  <div className="flex relative">
                    <Input
                      labelText="Password"
                      name="password"
                      formik={form}
                      placeholder="Enter Password"
                      type={showPassword ? "text" : "password"}
                      className="ml-3 md:ml-0 lg:ml-0"
                    />
                    <p
                      className="absolute right-3 top-[55%] transform -translate-y-1/2 text-gray-500 cursor-pointer mt-2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FiEyeOff size={20} />
                      ) : (
                        <BsEye size={20} />
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <Button
                    type="submit"
                    className="cursor-pointer bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full rounded-lg text-white p-4 hover:opacity-90 transition duration-200"
                  >
                    Login
                  </Button>
                </div>

                <div className="mt-4 text-center">
                  <a
                    className="font-normal text-sm sm:text-base text-[#111827]"
                  >
                    Forgot Password?
                  </a>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-sm">
                    Don't have an account?{" "}
                    <a
                      href="/signup"
                      className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer font-normal text-sm sm:text-base"
                    >
                      Register Now
                    </a>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="hidden lg:block w-1/2">
          <img
            src={LoginFormFlower}
            alt="Login Flower"
            className="w-full h-screen object-cover rounded-l-3xl"
          />
        </div>
      </div>
    </>
  );
};

export default Login;
