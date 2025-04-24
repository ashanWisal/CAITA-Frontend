import { useParams } from "react-router-dom";
import contactUsApi from "@api/contactUsApi";
import { useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { updateLoader } from "@redux/slices/loaderSlice";

const ViewDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const api = new contactUsApi();

  const getData = async () => {
    dispatch(updateLoader(true));
    const res = await api.getAllRequest(); 
    dispatch(updateLoader(false));
    return res;
  };

  const { data: requestData, isLoading } = useQuery({
    queryKey: ['requestData'],
    queryFn: getData,
  });

  const clinician = requestData?.data?.items?.find(
    (item: any) => item._id === id
  );

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (!clinician) return <div className="p-4">No data found for this ID</div>;

  return (
    <div className="p-4 space-y-6 px-5">
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-[20px] font-bold text-[#111827] mb-4">
          Request Detail
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm">
          {[
            {
              label: "Full Name",
              value: `${clinician.firstName} ${clinician.lastName || ""}`,
            },
            { label: "Email", value: clinician.email },
            { label: "Phone Number", value: clinician.phoneNumber },
            { label: "Status", value: clinician.status },
            {
              label: "Created At",
              value: new Date(clinician.createdAt).toLocaleString(),
            },
            { label: "Message", value: clinician.message },
          ].map((item, idx) => (
            <div key={idx}>
              <p className="font-normal text-[#474747] text-sm">{item.label}</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {item.value || "-"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
