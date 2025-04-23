
const ViewDetailsRequests = () => {

  const clinicianInformation = {
    full_name: "Ethan",
    last_name: "Roberts",
    email: "ethan.roberts@example.com",
    phone_number: "(646) 555-7634",
  };

  return (
    <>
      <div className="p-4 space-y-6 px-5">
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-[20px] font-bold text-[#111827] mb-4">
            Request Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm">
            {[
              { label: "Full Name", value: clinicianInformation.full_name },
              {
                label: "Last Name",
                value: clinicianInformation.last_name,
              },
              { label: "Email", value: clinicianInformation.email },
              {
                label: "Phone Number",
                value: clinicianInformation.phone_number,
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

export default ViewDetailsRequests;
