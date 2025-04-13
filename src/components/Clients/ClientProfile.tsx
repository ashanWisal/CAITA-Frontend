import { ClientApi } from "@api/clientApi";
import ProfileImage from "@assets/Images/ProfileImage.png";
import { Header } from "@components/Header";
import { AddNewClientModel } from "@components/Modals/AddNewClient";
import ResetClientPasswordModal from "@components/Modals/ResetClientPassword/ResetClientPasswordModal";
import ChangePasswordModal from "@components/profile/ChangePasswordModal";
import { RootState } from "@redux/store";
import { PencilIcon } from "@svg";
import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

const ClientProfile = () => {
    const { id } = useParams<{ id: string }>();
    const [client, setClient] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [modalOption, setModalOption] = useState(0);

    const clientApi = new ClientApi();

    // Get current user data from Redux store
    const currentUser = useSelector((state: RootState) => state.user_store?.user_info);
    const userRole = currentUser?.role;
    const isOwnProfile = userRole === "CLIENT" && currentUser?.user?._id === id;

    const fetchClientData = async () => {
        try {
            setLoading(true);
            const response = await clientApi.getClientById(id || "");
            if (response.success && response.client) {
                setClient(response.client);
            } else {
                toast.error("Failed to fetch client information");
            }
        } catch (error) {
            console.error("Error fetching client:", error);
            toast.error("An error occurred while fetching client data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchClientData();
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
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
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

    if (!client) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl text-red-500">Client not found</div>
            </div>
        );
    }

    return (
        <>
            <div className="bg-white p-4 px-5">
                <Header isSearchBar={false} title="Client Profile" />
            </div>

            <div className="p-4 space-y-6 px-5">
                {/* Client Information */}
                <div className="bg-white shadow-md rounded-xl p-6 relative">
                    <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
                        <div className="flex items-center gap-4">
                            <img
                                src={client.profilePicture || ProfileImage}
                                alt="Profile"
                                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
                            />
                            <p>Client Information</p>
                        </div>
                        {(userRole === "CLINICAL" || isOwnProfile) && (
                            <p
                                className="cursor-pointer"
                                onClick={() => setModalOption(1)}
                            >
                                <PencilIcon />
                            </p>
                        )}
                    </div>
                    <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 text-sm mt-4">
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Full Name</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {client.firstName} {client.lastName}
                            </p>
                        </div>
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Email</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {client.email}
                            </p>
                        </div>
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Phone Number</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {client.phoneNumber || "N/A"}
                            </p>
                        </div>
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Date of Birth</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {formatDate(client.dob)} ({calculateAge(client.dob)} years)
                            </p>
                        </div>
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Gender</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                {client.gender ? client.gender.charAt(0).toUpperCase() + client.gender.slice(1) : "N/A"}
                            </p>
                        </div>
                        <div>
                            <p className="font-normal text-[#474747] text-sm">Status</p>
                            <p className="text-[#111827] text-[18px] font-medium">
                                <span className={`inline-block px-2 py-1 rounded-full text-sm ${client.status === "Active" ? "bg-green-100 text-green-800" :
                                    client.status === "Inactive" ? "bg-red-100 text-red-800" :
                                        "bg-yellow-100 text-yellow-800"
                                    }`}>
                                    {client.status || "N/A"}
                                </span>
                            </p>
                        </div>
                        {client.lastVisitAt && (
                            <div>
                                <p className="font-normal text-[#474747] text-sm">Last Visit</p>
                                <p className="text-[#111827] text-[18px] font-medium">
                                    {formatDate(client.lastVisitAt)}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Password Management */}
                <div className="bg-white shadow-md rounded-xl p-5 flex justify-between items-center flex-wrap">
                    <div>
                        <p className="font-bold text-[#111827] text-[20px]">Password Management</p>
                        <p className="text-sm text-gray-500">Manage client's account password</p>
                    </div>

                    {userRole === "CLINICAL" ? (
                        <Button
                            className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
                            onClick={() => setModalOption(2)}
                        >
                            Reset Password
                        </Button>
                    ) : isOwnProfile && (
                        <Button
                            className="bg-gradient-to-r from-[#6A0DAD] to-[#B22222] w-full sm:w-[180px] rounded-lg text-white p-4 cursor-pointer"
                            onClick={() => setModalOption(3)}
                        >
                            Change Password
                        </Button>
                    )}
                </div>

                {/* Session History (Optional) */}
                {client.sessionHistory && client.sessionHistory.length > 0 && (
                    <div className="bg-white shadow-md rounded-xl p-6 relative">
                        <div className="text-[20px] font-bold text-[#111827] mb-4">
                            <p>Session History</p>
                        </div>
                        <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

                        <div className="mt-4">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Date
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Session Type
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Duration
                                        </th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Notes
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {client.sessionHistory.map((session: any, index: number) => (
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
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Clinical Notes (Only visible to Clinical users) */}
                {userRole === "CLINICAL" && client.clinicalNotes && (
                    <div className="bg-white shadow-md rounded-xl p-6 relative">
                        <div className="text-[20px] font-bold text-[#111827] mb-4 flex justify-between flex-wrap">
                            <p>Clinical Notes</p>
                            <p className="cursor-pointer">
                                <PencilIcon />
                            </p>
                        </div>
                        <div className="py-4 border-b-1 border-[#E5E5E5]"></div>

                        <div className="mt-4 prose max-w-none">
                            {client.clinicalNotes ? (
                                <div dangerouslySetInnerHTML={{ __html: client.clinicalNotes }} />
                            ) : (
                                <p className="text-gray-500 italic">No clinical notes available.</p>
                            )}
                        </div>
                    </div>
                )}

                {/* Edit Client Modal */}
                {modalOption === 1 && (
                    <AddNewClientModel
                        isOpen={modalOption === 1}
                        onClose={() => setModalOption(0)}
                        clientData={{
                            id: client._id,
                            firstName: client.firstName,
                            lastName: client.lastName,
                            email: client.email,
                            phoneNumber: client.phoneNumber,
                            dob: client.dob,
                            gender: client.gender,
                            password: '',
                            confirmPassword: '',
                            profilePicture: client.profilePicture,
                            clinicalId: client.clinicalId,
                            isActive: true,
                        }}
                        onSuccess={() => {
                            fetchClientData();
                            setModalOption(0);
                        }}
                        edit={true}
                    />
                )}

                {/* Reset Password Modal (for Clinical users) */}
                {modalOption === 2 && (
                    <ResetClientPasswordModal
                        isOpen={modalOption === 2}
                        onClose={() => setModalOption(0)}
                        clientId={client._id}
                        clientName={`${client.firstName} ${client.lastName}`}
                        onSuccess={() => {
                            toast.success("Password reset successfully");
                            setModalOption(0);
                        }}
                    />
                )}

                {/* Change Password Modal (for Client users) */}
                {modalOption === 3 && (
                    <ChangePasswordModal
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

export default ClientProfile;