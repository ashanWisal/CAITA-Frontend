import { AdminApi } from "@api/adminApi";
import { updateLoader } from "@redux/slices/loaderSlice";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router";

const AdminProfile = () => {
    const api = new AdminApi();
    const dispatch = useDispatch();
    const { id } = useParams();
    const navigate = useNavigate();

    const getAdminData = async () => {
        if (!id) throw new Error("ID is missing from the URL");
        dispatch(updateLoader(true));
        try {
            const res = await api.getAdminById(id);
            return res;
        } finally {
            dispatch(updateLoader(false));
        }
    };
    
    const { data: admin, isLoading, isError, error } = useQuery({
        queryKey: ['admin-details', id],
        queryFn: getAdminData,
        enabled: !!id, 
    }); 
    
    console.log(admin,"admin");
    

   

    if (isLoading) {
        return <div className="text-center py-8">Loading admin profile...</div>;
    }

    if (isError) {
        return (
            <div className="text-center py-8 text-red-500">
                Error loading admin profile: {error.message}
            </div>
        );
    }

    if (!admin) {
        return <div className="text-center py-8">No admin data found</div>;
    }

    return (
        <div className="bg-white shadow-md rounded-xl m-4">
     <div className="  p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Admin Profile</h2>
              
            </div>
            
            <div className="space-y-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">Full Name</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                        {admin?.admin?.name || "Not available"}
                    </p>
                </div>
                
                <div>
                    <p className="text-sm font-medium text-gray-500">Email</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">
                        {admin?.admin?.email || "Not available"}
                    </p>
                </div>
            </div>
        </div>
        </div>
   
    );
};

export default AdminProfile;
