import { useEffect, useState } from "react";
import { CrisiAlertRightIcon } from "@svg";
import { AdminApi } from "@api/adminApi";
import profileImage from "@assets/Images/ProfileImage.png";

interface ClinicalData {
  _id: string;
  full_name: string;
  email: string;
  license_image?: string;
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

const ClinicianCard = () => {
  const [clinicals, setClinicals] = useState<ClinicalData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  const fetchClinicals = async (page: number, isLoadMore: boolean = false) => {
    try {
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setIsLoading(true);
      }

      const api = new AdminApi();
      const response = await api.getAllClinicians(
        { is_active: true },
        page,
        10
      );

      if (response.success && response.data?.items) {
        // Transform clinicals to match existing design
        const transformedClinicals: ClinicalData[] = response.data.items.map(
          (clinical: {
            _id: string;
            full_name: string;
            email: string;
            license_image?: string;
          }) => ({
            ...clinical,
            license_image:
              clinical.license_image ||
              `/api/placeholder/40/40?text=${clinical.full_name
                .charAt(0)
                .toUpperCase()}`,
          })
        );

        // Append or replace based on whether it's a load more action
        setClinicals((prev) =>
          isLoadMore ? [...prev, ...transformedClinicals] : transformedClinicals
        );

        // Update pagination info
        setPagination({
          page: response.data.page,
          limit: response.data.limit,
          total: response.data.total,
          totalPages: response.data.totalPages,
        });
      } else {
        setError("Failed to fetch clinician data");
      }
    } catch (err) {
      console.error("Error fetching clinicians:", err);
      setError("An error occurred while fetching clinicians");
    } finally {
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchClinicals(1);
  }, []);

  const handleLoadMore = () => {
    fetchClinicals(pagination.page + 1, true);
  };

  if (isLoading) {
    return (
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[515px] flex flex-col">
        <div className="flex justify-between pb-2">
          <h2 className="text-lg font-semibold">Clinicians</h2>
        </div>
        <div className="overflow-auto flex-1 flex items-center justify-center">
          <p className="text-gray-500">Loading clinicians...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[515px] flex flex-col">
        <div className="flex justify-between pb-2">
          <h2 className="text-lg font-semibold">Clinicians</h2>
        </div>
        <div className="overflow-auto flex-1 flex items-center justify-center">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-2xl h-[515px] flex flex-col">
      <div className="flex justify-between pb-2">
        <h2 className="text-lg font-semibold">Clinicians</h2>
      </div>

      {/* Scrollable content container */}
      <div className="overflow-auto flex-1">
        {clinicals.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500">
            No clinicians found
          </div>
        ) : (
          <>
            {clinicals.map((clinician) => (
              <div key={clinician._id}>
                <div className="flex items-center justify-between gap-2 border-t-[0.5px] border-[#111827]/10">
                  <div className="flex items-center gap-2 py-4">
                    <img
                      src={clinician?.license_image || profileImage}
                      alt="Profile"
                      className="w-8 h-8 rounded-full"
                      onError={(e) => {
                        const img = e.currentTarget;
                        img.onerror = null;
                        img.src = profileImage;
                      }}
                    />
                    <div>
                      <p className="font-medium mb-0">{clinician.full_name}</p>
                      <span className="text-sm text-gray-500">
                        {clinician.email}
                      </span>
                    </div>
                  </div>

                  <CrisiAlertRightIcon />
                </div>
              </div>
            ))}

            {/* Load More Button */}
            {pagination.page < pagination.totalPages && (
              <div className="flex justify-center py-4 border-t-[0.5px] border-[#111827]/10">
                <button
                  onClick={handleLoadMore}
                  disabled={isLoadingMore}
                  className="px-4 py-2 bg-gray-100 text-gray-700 cursor-pointer rounded-lg hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center"
                >
                  {isLoadingMore ? "Loading..." : "Load More"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ClinicianCard;
