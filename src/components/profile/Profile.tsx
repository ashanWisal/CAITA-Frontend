import { PencilIcon } from "@svg";
import license_imge_blue from "@assets/Images/license_imge_blue.svg";
import { Button } from "react-bootstrap";
import { Header } from "@components/Header";
import { useEffect, useState } from "react";
import ClinicianModal from "./ClinicianModal";
import LicenseDetailsModal from "./LicenseDetailsModal";
import { ChangePasswordModal } from "@pages/clients/modals/ChangePasswordModal";
import ClinicalApi from "@api/clinicalApi";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@redux/store";
import { toast } from "react-toastify";
import { useParams } from "react-router";
import { updateLoader } from "@redux/slices/loaderSlice";
// import ChangePasswordModal from "./ChangePasswordModal";

const ClinicianInfo = () => {
  const [clinicianInformation, setClinicianInformation] = useState<any>(null);
  const [clinicianInformationmodal, setClinicianInformationmodal] =
    useState<any>(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const clinicalApi = new ClinicalApi();
  const { id } = useParams<{ id: string }>();

  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );

  const fetchClinicianData = async () => {
    try {
      dispatch(updateLoader(true));
      const response = await clinicalApi.getClinicalById(
        currentUser?.user?._id || ""
      );
      dispatch(updateLoader(false));

      if (response.success && response.clinical) {
        setClinicianInformation(response.clinical);
      } else {
        toast.error("Failed to fetch clinician information");
      }
    } catch (error) {
      console.error("Error fetching clinician:", error);
      toast.error("An error occurred while fetching clinician data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser?.user?._id) {
      fetchClinicianData();
    }
  }, [currentUser]);

  const handleModalClose = (val: number) => {
    setClinicianInformationmodal(val === 1 ? 1 : null);

    // Refresh clinician data if modal was closed (not opened)
    if (val !== 1) {
      fetchClinicianData();
    }
  };
  return (
    <>
      <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title={"Profile"} />
      </div>

      <div className="p-4 space-y-6 px-5">
        <div className="bg-white shadow-md rounded-xl p-6 relative">
          <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
            <p>Clinician Information</p>
            <p
              className="cursor-pointer"
              onClick={() => setClinicianInformationmodal(1)}
            >
              <PencilIcon />
            </p>
          </div>
          <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm mt-4">
            <div>
              <p className="font-normal text-[#474747] text-sm"> Full Name</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.full_name}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Practice Name
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.practice_name}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Email</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.email}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Phone Number</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.phone_number}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Practice Street Address
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.practice_street_address}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">City</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {" "}
                {clinicianInformation?.city}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">State</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {" "}
                {clinicianInformation?.state}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Zip Code</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {clinicianInformation?.zip_code}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center flex-wrap">
          <div>
            <p className="font-bold text-[#111827] text-[20px]">
              Change Password
            </p>
            <p className="text-sm text-gray-500">
              Last Update{" "}
              {clinicianInformation?.updatedAt &&
                new Date(clinicianInformation.updatedAt).toLocaleString(
                  "en-US",
                  {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }
                )}
            </p>
          </div>

          <Button
            className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
            onClick={() => setClinicianInformationmodal(3)}
          >
            Change Password
          </Button>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 relative">
          <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
            <p>License Details</p>
            <p
              className="cursor-pointer"
              onClick={() => setClinicianInformationmodal(2)}
            >
              <PencilIcon />
            </p>
          </div>
          <div className="mb-5 py-1 border-b-1 border-[#E5E5E5]"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-sm text-gray-500">State of Licensure</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {" "}
                {clinicianInformation?.state_of_license}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">License Number</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {" "}
                {clinicianInformation?.license_number}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">License Type</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {clinicianInformation?.license_type}
              </p>
            </div>
          </div>

          <h3 className="text-md font-semibold mt-4">Supervisor Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm mt-2">
            <div>
              <p className="text-sm text-gray-500">Supervisor's Name</p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {" "}
                {clinicianInformation?.supervisor_name || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                Supervisor's License Number
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {" "}
                {clinicianInformation?.supervisor_license_number || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                State of Supervisor's Active License
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {" "}
                {clinicianInformation?.state_of_supervisor_active_license ||
                  "N/A"}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">
                Supervisor's Email Address
              </p>
              <p className="text-[#111827] font-semibold text-[18px]">
                {clinicianInformation?.supervisors_email_address || "N/A"}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-sm text-gray-500 mb-2">License Image</p>
            <img
              src={clinicianInformation?.license_image || license_imge_blue}
              alt="License Image"
              className="max-w-full h-auto"
            />
          </div>
        </div>

        {clinicianInformationmodal === 1 && (
          <ClinicianModal
            isOpen={clinicianInformationmodal}
            onClose={handleModalClose}
            heading={""}
            text={"Edit Clinician Information"}
            clinicianData={clinicianInformation}
          />
        )}

        {clinicianInformationmodal === 2 && (
          <LicenseDetailsModal
            isOpen={clinicianInformationmodal}
            onClose={handleModalClose}
            heading={""}
            clinicianData={clinicianInformation}
          />
        )}

        {clinicianInformationmodal === 3 && (
          <ChangePasswordModal
            isOpen={clinicianInformationmodal === 3}
            onClose={() => handleModalClose(0)}
            heading={""}
          />
        )}
      </div>
    </>
  );
};

export default ClinicianInfo;
