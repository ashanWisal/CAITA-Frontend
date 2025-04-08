import { Button } from "@components/common";
import { Image } from "@components/common/Image";
import React, { useState } from "react";

import signup_bg from "@assets/Images/signup_bg.jpg";
import verification_icon from "@assets/Images/verification_icon.svg";
import white_logo from "@assets/Images/white_logo.svg";
import { useFormik } from "formik";
import { ClinicianInformationDto } from "@dto/ClinicianInformation.dto";
import StepZero from "@components/SignupComp/StepZero";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import { ROUTE_HOME } from "@routes/Constants";

const steps = [
  "Clinician Information",
  "License Verification",
  // "License Verification",
  "Verification Process",
];

const ClinicianInformation: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const form = useFormik({
    initialValues: new ClinicianInformationDto(),
    validationSchema: ClinicianInformationDto.yupSchema(),
    onSubmit: async (values) => {
      values.email = values.email?.toLowerCase();
      
    },
  });

  const handleButtonClick = async () => {
    try {
      if (currentStep === 0) {
        const fields = [
          "prefix",
          "fullName",
          "practiceName",
          "email",
          "phoneNumber",
          "practiceStreetAddress",
          "zipCode",
          "password",
          "confirmPassword",
        ];

        fields.forEach((field) => form.setFieldTouched(field, true));

        const errors = await form.validateForm();

        const hasErrors = fields.some(
          (field) => errors[field as keyof ClinicianInformationDto]
        );

        if (!hasErrors) {
          setCurrentStep(1);
        }
      }
       else if (currentStep === 1) {
        form.setFieldTouched("licenseNumber", true);

        const errors = await form.validateForm();

        if (!errors.licenseNumber) {
          setCurrentStep(2);
        }
      } else if (currentStep === 2) {
        const fields = ["supervisorsName", "emailAddress"];
        fields.forEach((field) => form.setFieldTouched(field, true));

        const errors = await form.validateForm();

        const hasErrors = fields.some(
          (field) => errors[field as keyof ClinicianInformationDto]
        );

        if (!hasErrors) {
          setCurrentStep(3);
        }
      } else {
        form.handleSubmit();
      }
    } catch (error) {}
  };

  // useEffect(() => {
  //   console.log("form.values are", form.values);
  //   console.log("kkk", form.errors);
  // }, [form.values, form.errors]);

  return (
    <div className="relative w-full">
      <div className="relative w-full h-[231px] flex justify-center items-center">
        <Image
          src={signup_bg}
          alt="Background"
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute top-6 left-6">
          <a href={ROUTE_HOME}>
            <Image
              src={white_logo}
              alt="white_logo"
              className="w-24 h-auto ml-20 mt-20"
            />
            <p className="text-center text-[#ffff] ml-18 font-normal">
              by thinkaita llc
            </p>
          </a>
        </div>
      </div>

      <div className="relative bg-white md:ml-24 md:mr-24 rounded-3xl pt-9 pb-16 top-[-50px] shadow-lg">
        {/* Stepper Navigation */}

        <div className="flex flex-wrap justify-center sm:justify-between mb-4 sm:mb-6 px-4 sm:px-8 md:px-16 lg:px-24">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-2 sm:gap-3 items-center mb-2 sm:mb-0 mx-2 sm:mx-0"
            >
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex items-center justify-center rounded-full text-xs sm:text-sm ${
                  index === currentStep
                    ? "bg-gradient-to-r from-[#6A0DAD] to-[#B22222] text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {index + 1}
              </div>
              <p
                className={`text-xs sm:text-sm ${
                  index === currentStep
                    ? "text-black font-semibold"
                    : "text-gray-500"
                }`}
              >
                {step}
              </p>
            </div>
          ))}
        </div>
        <form className="max-w-8xl mx-[6%]" onSubmit={form?.handleSubmit}>
          <p className="font-semibold text-[20px] md:text-[40px] bg-gradient-to-r from-[#6A0DAD] via-[#8A1B5F] to-[#B22222] bg-clip-text text-transparent">
            {steps[currentStep]}
          </p>

          {/* Step-based Form Sections */}
          {currentStep === 0 && <StepZero form={form} />}

          {/* {currentStep === 1 && <StepOne form={form} />} */}

          {currentStep === 1 && <StepTwo form={form} />}

          {currentStep === 2 && (
  <div className="w-full flex flex-col gap-3 sm:gap-4 md:gap-5 px-4 sm:px-6 md:px-8">
    <div className="flex justify-center">
      <Image
        src={verification_icon}
        alt="verification_icon"
        className="w-[80px] sm:w-[100px] md:w-[120px]"
      />
    </div>
    <p className="text-center font-bold text-lg sm:text-3xl md:text-4xl lg:text-[40px] text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222]">
      Verification in Progress
    </p>
    <p className="text-center text-sm sm:text-base md:text-lg lg:text-[18px] font-normal text-[#111827] px-4 sm:px-12 md:px-24 lg:px-48 xl:px-76">
      Your verification process is currently underway. Our system is
      reviewing your details to ensure a secure and seamless
      experience with CAITA.
    </p>
  </div>
)}

          <div className="mt-6 flex md:justify-end">
            {currentStep < steps.length - 1 ? (
              <Button
                // onClick={nextStep}
                className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-[150px] rounded-lg text-white p-4 cursor-pointer"
                onClick={handleButtonClick}
                // type="submit"
              >
                Next
              </Button>
            ) : (
              ""
            )}
          </div>

          {currentStep === 0 && (
            <div className="flex md:justify-center mt-4">
              <p className="font-normal text-[16px]">
                Already have an account?{" "}
                <a
                  href="/Login"
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer"
                >
                  Log In
                </a>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ClinicianInformation;
