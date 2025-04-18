import React from "react";
import { useFormik } from "formik";
import { Button } from "react-bootstrap";
import * as Yup from "yup";

import Input from "@components/common/Input/Input";

const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]+$/, "Phone number must contain only digits"),
  message: Yup.string().required("Message is required"),
});

const ContactUsForm: React.FC = () => {
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted", values);
    },
  });

  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-100 md:mx-14 py-10 rounded-lg border border-gray-300">
      <form onSubmit={formik.handleSubmit} className="max-w-8xl mx-[6%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            labelText="First Name"
            name="firstName"
            placeholder="Enter your first name"
            required
            formik={formik}
          />
          <Input
            labelText="Last Name"
            name="lastName"
            placeholder="Enter your last name"
            required
            formik={formik}
          />
          <Input
            labelText="Email"
            name="email"
            placeholder="Enter email"
            type="email"
            required
            formik={formik}
          />
          <Input
            labelText="Phone Number"
            name="phone"
            placeholder="Enter phone number"
            required
            formik={formik}
          />
        </div>

        <div className="mt-4">
          <label className="text-[#071437] text-base">Message</label>
          <textarea
            name="message"
            placeholder="Write your message here"
            className="w-full border-[#E4E8EE] border bg-[#FFFFFF] rounded-md p-4 mt-1 h-24 focus:outline-none"
            onChange={formik.handleChange}
            value={formik.values.message}
            onBlur={formik.handleBlur}
          />
          {formik.touched.message && formik.errors.message && (
            <div className="text-red-500 text-xs mt-1">
              {formik.errors.message}
            </div>
          )}
        </div>

        <div className="mt-4">
          <Button
            type="submit"
            className="bg-gradient-to-r from-purple-700 to-red-500 w-full sm:w-[150px] rounded-lg text-white p-4 cursor-pointer"
            disabled={formik.isSubmitting}
          >
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactUsForm;
