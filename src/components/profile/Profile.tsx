import { PencilIcon } from "@svg";

import license_imge_blue from "@assets/Images/license_imge_blue.svg";
import { Button } from "react-bootstrap";
import { Header } from "@components/Header";

import { useState } from "react";

import ClinicianModal from "./ClinicianModal";

const ClinicianInfo = () => {

  

  const [clinicianInformation, setClinicianInformation] = useState(false);

  const BaseAssignModel = () => {
    setClinicianInformation(!clinicianInformation);
  };

  return (
    <>
      <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title={"Profile"} />
      </div>

      <div className="p-4 space-y-6 px-5">

        <div className="bg-white shadow-md rounded-xl p-6 relative">
          <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between ">
            <p>Clinician Information</p>
            <p className="cursor-pointer">
              {" "}
              <PencilIcon />
            </p>
          </div>
          <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

          <div className="grid grid-cols-2 gap-4 text-sm mt-4">
            <div>
              <p className="font-normal text-[#474747] text-sm">Full Name</p>
              <p className="text-[#111827] text-[18px] font-medium">
                Ethan Roberts
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Practice Name
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                Ethan Roberts
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Email</p>
              <p className="text-[#111827] text-[18px] font-medium">
                ethan.roberts@example.com
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Phone Number</p>
              <p className="text-[#111827] text-[18px] font-medium">
                (646) 555-7634
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Practice Street Address
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                Street 5 Block D
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">City</p>
              <p className="text-[#111827] text-[18px] font-medium">New York</p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">State</p>
              <p className="text-[#111827] text-[18px] font-medium">NY</p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Zip Code</p>
              <p className="text-[#111827] text-[18px] font-medium">12345</p>
            </div>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center">
          <div>
            <p className="font-bold text-[#111827] text-[20px]">
              Change Password
            </p>
            <p className="text-sm text-gray-500">Last Update 5/5/2025</p>
          </div>

          <Button
            className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-[180px] rounded-lg text-white p-4 cursor-pointer"
            onClick={BaseAssignModel}
          >
            Change Password
          </Button>
        </div>

        {/* License Details */}
        <div className="bg-white shadow-md rounded-lg p-6 relative">
          <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between ">
            <p>License Details</p>
            <p className="cursor-po">
              {" "}
              <PencilIcon />
            </p>
          </div>
          <div className=" mb-5  py-1 border-b-1 border-[#E5E5E5]"></div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-sm text-gray-500">State of Licensure</p>
              <p className="text-[#111827] font-semibold text-[18px]">NY</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">License Number</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                1234567890
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">License Type</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                Licensed Professional Counselor (LPC)
              </p>
            </div>
          </div>

          {/* Supervisor Information */}
          <h3 className="text-md font-semibold mt-4">Supervisor Information</h3>
          <div className="grid grid-cols-2 gap-4 text-sm mt-2">
            <div>
              <p className="text-sm text-gray-500">Supervisor's Name</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                Ethan Roberts
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                Supervisor’s License Number
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">
                0987654321
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                State of Supervisor’s Active License
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">NY</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                Supervisor’s Email Address
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">
                ethan.roberts@example.com
              </p>
            </div>
          </div>

          {/* License Image */}
          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">License Image</p>

            <img src={license_imge_blue} alt="license_imge_blue" />
          </div>
        </div>
        <ClinicianModal
        isOpen={clinicianInformation}
        onClose={BaseAssignModel}
        heading={""}
        text={""}
      />
    
       
      </div>
    </>
  );
};

export default ClinicianInfo;
