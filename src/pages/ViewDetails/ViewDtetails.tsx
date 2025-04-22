import React from "react";
import { Header } from "@components/Header";
import license_imge_blue from "@assets/Images/license_imge_blue.svg";

const ViewDetails = () => {
  // Static clinician data
  const clinicianInformation = {
    full_name: "Ethan Roberts",
    practice_name: "Ethan Roberts",
    email: "ethan.roberts@example.com",
    phone_number: "(646) 555-7634",
    Message: "Street 5 Block D",
 
  };

  return (
    <>
      {/* Optional header */}
      {/* <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title="Clinician Details" />
      </div> */}

      {/* Navbar of view profile page */}
      {/* <div className="bg-white p-4 px-5 border-b border-gray-200 space-y-6">
        <div className="flex space-x-8">
          <button className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A0DAD] to-[#B22222] font-semibold text-lg pb-2 relative">
            Clinician Information
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#6A0DAD] to-[#B22222]"></span>
          </button>
        </div>
      </div> */}

      <div className="p-4 space-y-6 px-5">
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-[20px] font-bold text-[#111827] mb-4">
            Clinician Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm">
            {[
              { label: "Full Name", value: clinicianInformation.full_name },
              {
                label: "Practice Name",
                value: clinicianInformation.practice_name,
              },
              { label: "Email", value: clinicianInformation.email },
              {
                label: "Phone Number",
                value: clinicianInformation.phone_number,
              },
              {
                label: "Message",
                value: clinicianInformation.Message,
              },
          
            ].map((item, idx) => (
              <div key={idx}>
                <p className="font-normal text-[#474747] text-sm">
                  {item.label}
                </p>
                <p className="text-[#111827] text-[18px] font-medium">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewDetails;
