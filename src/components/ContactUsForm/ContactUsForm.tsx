import React from "react";
import Input from "@components/common/Input/Input";
import { Button } from "react-bootstrap";

const ContactUsForm: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-pink-100 to-pink-100 md:mx-14 py-10 rounded-lg border border-gray-300">
      <form className="max-w-8xl mx-[6%]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            labelText="First Name"
            name="firstName"
            placeholder="Enter your first name"
            required
          />
          <Input
            labelText="Last Name"
            name="lastName"
            placeholder="Enter your last name"
            required
          />
          <Input
            labelText="Email"
            name="email"
            placeholder="Enter email"
            type="email"
            required
          />
          <Input
            labelText="Phone Number"
            name="phone"
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="mt-4">
          <label className="text-[#071437] text-base">Message</label>
          <textarea
            name="message"
            placeholder="Write your message here"
            className="w-full border-[#E4E8EE] border bg-[#FFFFFF] rounded-md p-4 mt-1 h-24 focus:outline-none"
          />
        </div>

        <div className="mt-4">
          <Button
            type="submit"
            className="bg-gradient-to-r from-purple-700 to-red-500 w-full sm:w-[150px] rounded-lg text-white p-4 cursor-pointer"
          >
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ContactUsForm;
