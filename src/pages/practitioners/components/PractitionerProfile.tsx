import ProfileImage from "@assets/Images/ProfileImage.png";
import { Header } from "@components/Header";
import { RootState } from "@redux/store";
import { PencilIcon } from "@svg";
import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ResetPractitionerPasswordModal from "@components/Modals/ResetPractitionerPasswordModal/ResetPractitionerPasswordModal";
import PractitionerChangePasswordModal from "../modals/PractitionerChangePasswordModal";
import { PractitionerModel } from "../modals";
import { PractitionerApi } from "./practitonerApi";

const PractitionerProfile = () => {
  const { id } = useParams<{ id: string }>();
  const [practitioner, setPractitioner] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [modalOption, setModalOption] = useState(0);

  const practitionerApi = new PractitionerApi();

  // Get current user data from Redux store
  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = currentUser?.role;
  const isOwnProfile =
    userRole === "PRACTITIONER" && currentUser?.user?._id === id;

  const fetchPractitionerData = async () => {
    try {
      setLoading(true);
      const response = await practitionerApi.getPractitionerById(id || "");
      if (response.success && response.practitioner) {
        setPractitioner(response.practitioner);
      } else {
        toast.error("Failed to fetch practitioner information");
      }
    } catch (error) {
      console.error("Error fetching practitioner:", error);
      toast.error("An error occurred while fetching practitioner data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPractitionerData();
    }
  }, [id]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString();
    } catch (error) {
      return "Invalid Date";
    }
  };

  const calculateAge = (dob: string): number => {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  useEffect(() => {
    if (id) {
      fetchPractitionerData();
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <div className="bg-white p-4 px-5">
          <Header isSearchBar={false} title="Practitioner Profile" />
        </div>

        <div className="p-4 space-y-6 px-5">
          {/* Practitioner Information */}
          <div className="bg-white shadow-md rounded-xl p-6 relative">
            <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
              <div className="flex items-center gap-4">
                <img
                  src={practitioner?.profilePicture || ProfileImage}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                  onError={(e) => {
                    e.currentTarget.src = ProfileImage;
                  }}
                />
                <p>Practitioner Information</p>
              </div>
              {(userRole === "CLINICAL" || isOwnProfile) && (
                <p className="cursor-pointer" onClick={() => setModalOption(1)}>
                  <PencilIcon />
                </p>
              )}
            </div>
            <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm mt-4">
              {/* <div>
                            <p className="font-normal text-[#474747] text-sm">Full Name</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {practitioner.firstName} {practitioner.lastName}
                            </p>
                        </div> */}
              <div>
                <p className="font-normal text-[#474747] text-sm">
                  Practice Name
                </p>
                <p className="text-[#111827] text-[18px] font-medium">
                  {practitioner?.practice_name}
                </p>
              </div>
              <div>
                <p className="font-normal text-[#474747] text-sm">Email</p>
                <p className="text-[#111827] text-[18px] font-medium">
                  {practitioner?.email}
                </p>
              </div>
              <div>
                <p className="font-normal text-[#474747] text-sm">
                  Phone Number
                </p>
                <p className="text-[#111827] text-[18px] font-medium">
                  {practitioner?.phoneNumber || "N/A"}
                </p>
              </div>
              <div>
                <p className="font-normal text-[#474747] text-sm">Status</p>
                <p className="text-[#111827] text-[18px] font-medium">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-sm ${
                      practitioner.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : practitioner.status === "Inactive"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {practitioner.status || "N/A"}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="font-normal text-[#474747] text-sm">
                Practice Address
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.practice_street_address}, {practitioner.city},{" "}
                {practitioner.state} {practitioner.zip_code}
              </p>
            </div>

            {practitioner.lastVisitAt && (
              <div className="mt-4">
                <p className="font-normal text-[#474747] text-sm">Last Visit</p>
                <p className="text-[#111827] text-[18px] font-medium">
                  {formatDate(practitioner.lastVisitAt)}
                </p>
              </div>
            )}
          </div>

          {/* Password Management */}
          <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center flex-wrap">
            <div>
              <p className="font-bold text-[#111827] text-[20px]">
                Password Management
              </p>
              <p className="text-sm text-gray-500">
                Manage practitioner's account password
              </p>
            </div>

            {userRole === "CLINICAL" ? (
              <Button
                className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
                onClick={() => setModalOption(2)}
              >
                Reset Password
              </Button>
            ) : (
              isOwnProfile && (
                <Button
                  className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
                  onClick={() => setModalOption(3)}
                >
                  Change Password
                </Button>
              )
            )}
          </div>

          {/* Session History (Optional) */}
          {practitioner.sessionHistory &&
            practitioner.sessionHistory.length > 0 && (
              <div className="bg-white shadow-md rounded-xl p-6 relative">
                <div className="text-[20px] font-bold text-[#111827] mb-4">
                  <p>Session History</p>
                </div>
                <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

                <div className="mt-4">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Date
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Session Type
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Duration
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {practitioner.sessionHistory.map(
                        (session: any, index: number) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {formatDate(session.date)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {session.type}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {session.duration} minutes
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {session.notes || "No notes"}
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Clinical Notes (Only visible to Clinical users) */}
          {userRole === "CLINICAL" && practitioner.clinicalNotes && (
            <div className="bg-white shadow-md rounded-xl p-6 relative">
              <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
                <p>Clinical Notes</p>
                <p className="cursor-pointer">
                  <PencilIcon />
                </p>
              </div>
              <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

              <div className="mt-4 prose max-w-none">
                {practitioner.clinicalNotes ? (
                  <div
                    dangerouslySetInnerHTML={{
                      __html: practitioner.clinicalNotes,
                    }}
                  />
                ) : (
                  <p className="text-gray-500 italic">
                    No clinical notes available.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Edit Practitioner Modal */}
          {modalOption === 1 && (
            <PractitionerModel
              isOpen={modalOption === 1}
              onClose={() => setModalOption(0)}
              practitionerData={{
                id: practitioner._id,
                firstName: practitioner.firstName,
                lastName: practitioner.lastName,
                practice_name: practitioner.practice_name,
                email: practitioner.email,
                phoneNumber: practitioner.phoneNumber,
                practice_street_address: practitioner.practice_street_address,
                city: practitioner.city,
                state: practitioner.state,
                zip_code: practitioner.zip_code,
                license_number: practitioner.license_number,
                license_type: practitioner.license_type,
                dob: practitioner.dob,
                gender: practitioner.gender,
                password: "",
                confirmPassword: "",
                profilePicture: practitioner.profilePicture,
                clinicalId: practitioner.clinicalId,
                isActive: true,
              }}
              onSuccess={() => {
                fetchPractitionerData();
                setModalOption(0);
              }}
              edit={true}
            />
          )}

          {/* Reset Password Modal (for Clinical users) */}
          {modalOption === 2 && (
            <ResetPractitionerPasswordModal
              isOpen={modalOption === 2}
              onClose={() => setModalOption(0)}
              practitionerId={practitioner._id}
              practitionerName={`${practitioner.firstName} ${practitioner.lastName}`}
              onSuccess={() => {
                toast.success("Password reset successfully");
                setModalOption(0);
              }}
            />
          )}

          {/* Change Password Modal (for Practitioner users) - Now using PractitionerChangePasswordModal */}
          {modalOption === 3 && (
            <PractitionerChangePasswordModal
              isOpen={modalOption === 3}
              onClose={() => setModalOption(0)}
              heading=""
              onSuccess={() => {
                toast.success("Password changed successfully");
                setModalOption(0);
              }}
            />
          )}
        </div>
      </>
    );
  }

  if (!practitioner) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-red-500">Practitioner not found</div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white p-4 px-5">
        <Header isSearchBar={false} title="Practitioner Profile" />
      </div>

      <div className="p-4 space-y-6 px-5">
        {/* Practitioner Information */}
        <div className="bg-white shadow-md rounded-xl p-6 relative">
          <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
            <div className="flex items-center gap-4">
              <img
                src={practitioner.profilePicture || ProfileImage}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                onError={(e) => {
                  e.currentTarget.src = ProfileImage;
                }}
              />
              <p>Practitioner Information</p>
            </div>
            {(userRole === "CLINICAL" || isOwnProfile) && (
              <p className="cursor-pointer" onClick={() => setModalOption(1)}>
                <PencilIcon />
              </p>
            )}
          </div>
          <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm mt-4">
            <div>
              <p className="font-normal text-[#474747] text-sm">Full Name</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.firstName} {practitioner.lastName}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Practice Name
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.practice_name}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Email</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.email}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Phone Number</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.phoneNumber || "N/A"}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                Date of Birth
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {formatDate(practitioner.dob)} ({calculateAge(practitioner.dob)}{" "}
                years)
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Gender</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.gender
                  ? practitioner.gender.charAt(0).toUpperCase() +
                    practitioner.gender.slice(1)
                  : "N/A"}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">
                License Number
              </p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.license_number || "N/A"}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">License Type</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {practitioner.license_type || "N/A"}
              </p>
            </div>
            <div>
              <p className="font-normal text-[#474747] text-sm">Status</p>
              <p className="text-[#111827] text-[18px] font-medium">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-sm ${
                    practitioner.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : practitioner.status === "Inactive"
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {practitioner.status || "N/A"}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-8">
            <p className="font-normal text-[#474747] text-sm">
              Practice Address
            </p>
            <p className="text-[#111827] text-[18px] font-medium">
              {practitioner.practice_street_address}, {practitioner.city},{" "}
              {practitioner.state} {practitioner.zip_code}
            </p>
          </div>

          {practitioner.lastVisitAt && (
            <div className="mt-4">
              <p className="font-normal text-[#474747] text-sm">Last Visit</p>
              <p className="text-[#111827] text-[18px] font-medium">
                {formatDate(practitioner.lastVisitAt)}
              </p>
            </div>
          )}
        </div>

        {/* Password Management */}
        <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center flex-wrap">
          <div>
            <p className="font-bold text-[#111827] text-[20px]">
              Password Management
            </p>
            <p className="text-sm text-gray-500">
              Manage practitioner's account password
            </p>
          </div>

          {userRole === "CLINICAL" ? (
            <Button
              className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
              onClick={() => setModalOption(2)}
            >
              Reset Password
            </Button>
          ) : (
            isOwnProfile && (
              <Button
                className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
                onClick={() => setModalOption(3)}
              >
                Change Password
              </Button>
            )
          )}
        </div>

        {/* Session History (Optional) */}
        {practitioner.sessionHistory &&
          practitioner.sessionHistory.length > 0 && (
            <div className="bg-white shadow-md rounded-xl p-6 relative">
              <div className="text-[20px] font-bold text-[#111827] mb-4">
                <p>Session History</p>
              </div>
              <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

              <div className="mt-4">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Date
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Session Type
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Duration
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Notes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {practitioner.sessionHistory.map(
                      (session: any, index: number) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(session.date)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {session.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {session.duration} minutes
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {session.notes || "No notes"}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        {/* Clinical Notes (Only visible to Clinical users) */}
        {userRole === "CLINICAL" && practitioner.clinicalNotes && (
          <div className="bg-white shadow-md rounded-xl p-6 relative">
            <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
              <p>Clinical Notes</p>
              <p className="cursor-pointer">
                <PencilIcon />
              </p>
            </div>
            <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

            <div className="mt-4 prose max-w-none">
              {practitioner.clinicalNotes ? (
                <div
                  dangerouslySetInnerHTML={{
                    __html: practitioner.clinicalNotes,
                  }}
                />
              ) : (
                <p className="text-gray-500 italic">
                  No clinical notes available.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Edit Practitioner Modal */}
        {modalOption === 1 && (
          <PractitionerModel
            isOpen={modalOption === 1}
            onClose={() => setModalOption(0)}
            practitionerData={{
              id: practitioner._id,
              firstName: practitioner.firstName,
              lastName: practitioner.lastName,
              practice_name: practitioner.practice_name,
              email: practitioner.email,
              phoneNumber: practitioner.phoneNumber,
              practice_street_address: practitioner.practice_street_address,
              city: practitioner.city,
              state: practitioner.state,
              zip_code: practitioner.zip_code,
              license_number: practitioner.license_number,
              license_type: practitioner.license_type,
              dob: practitioner.dob,
              gender: practitioner.gender,
              password: "",
              confirmPassword: "",
              profilePicture: practitioner.profilePicture,
              clinicalId: practitioner.clinicalId,
              isActive: true,
            }}
            onSuccess={() => {
              fetchPractitionerData();
              setModalOption(0);
            }}
            edit={true}
          />
        )}

        {/* Reset Password Modal (for Clinical users) */}
        {modalOption === 2 && (
          <ResetPractitionerPasswordModal
            isOpen={modalOption === 2}
            onClose={() => setModalOption(0)}
            practitionerId={practitioner._id}
            practitionerName={`${practitioner.firstName} ${practitioner.lastName}`}
            onSuccess={() => {
              toast.success("Password reset successfully");
              setModalOption(0);
            }}
          />
        )}

        {/* Change Password Modal (for Practitioner users) - Now using PractitionerChangePasswordModal */}
        {modalOption === 3 && (
          <PractitionerChangePasswordModal
            isOpen={modalOption === 3}
            onClose={() => setModalOption(0)}
            heading=""
            onSuccess={() => {
              toast.success("Password changed successfully");
              setModalOption(0);
            }}
          />
        )}
      </div>
    </>
  );
};

export default PractitionerProfile;
