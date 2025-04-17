import { BaseDataTable } from "@components/BaseDataTable";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { Button } from "@components/common";
import { Header } from "@components/Header/";
import { ConfirmModal } from "@components/Modals/ConfirmModal/ConfirmModal";
import ResetPractitionerPasswordModal from "@components/Modals/ResetPractitionerPasswordModal/ResetPractitionerPasswordModal";
import { PractitionerDto } from "@dto/Practitioner.dto";
import { RootState } from "@redux/store";
import { FilterIcon, PractitionerWhiteIcon } from "@svg";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { DataListing } from "./components/DataListing";
import { PractitionerModel } from "./modals";
import { PractitionerApi } from "./api/practitonerApi";

// Define the interface for backend practitioner data
interface BackendPractitionerData {
  _id: string;
  firstName: string;
  lastName: string;
  practice_name: string;
  email: string;
  phoneNumber: string;
  dob: string;
  gender: string;
  practice_street_address: string;
  city: string;
  state: string;
  zip_code: string;
  license_number: string;
  license_type: string;
  status: string;
  profilePicture?: string;
  lastVisitAt?: Date | string;
  clinicalId?: string;
  isActive?: string | boolean;
}

const Practitioners = () => {
  const [isAddNewPractitionerModelOpen, setIsAddNewPractitionerModelOpen] = useState(false);
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [practitioners, setPractitioners] = useState<PractitionerDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPractitioner, setSelectedPractitioner] = useState<PractitionerDto | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [selectedPractitionersForDelete, setSelectedPractitionersForDelete] = useState<string[]>([]);

  const dispatch = useDispatch();

  // Get current user data from Redux store
  const currentUser = useSelector((state: RootState) => state.user_store?.user_info);
  const userRole = currentUser?.role;

  const navigate = useNavigate();
  const practitionerApi = new PractitionerApi();

  // Function to fetch practitioners
  const fetchPractitioners = async () => {
    try {
      setLoading(true);
      // Add search filter if there's a search term
      const filters = searchTerm ? { search: searchTerm } : {};
      const response = await practitionerApi.getAllPractitioners(filters, page, pageSize);

      if (response.success) {
        // Transform the data to match your expected format
        const formattedPractitioners = mapBackendToPractitionerProps(response.data.items);
        setPractitioners(formattedPractitioners);
        setTotalRows(response.data.total || 0);
      }
    } catch (error) {
      console.error('Error fetching practitioners:', error);
      toast.error('Failed to fetch practitioners. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Transform backend data to match PractitionerDataProps format
  const mapBackendToPractitionerProps = (backendData: BackendPractitionerData[]): PractitionerDto[] => {
    return backendData.map(practitioner => {
      // Here we're explicitly casting the gender to the expected type
      const typedGender = practitioner.gender as "male" | "female" | "other";

      // Convert isActive to boolean
      let isActive: boolean = true;
      if (practitioner.isActive !== undefined) {
        isActive = typeof practitioner.isActive === 'string'
          ? practitioner.isActive.toLowerCase() === 'true'
          : Boolean(practitioner.isActive);
      }

      return {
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
        gender: typedGender,
        password: '',
        confirmPassword: '',
        profilePicture: practitioner.profilePicture || '',
        clinicalId: practitioner.clinicalId,
        isActive: isActive
      };
    });
  };

  // Fetch practitioners when component mounts or when page/pageSize/searchTerm changes
  useEffect(() => {
    fetchPractitioners();
  }, [page, pageSize, searchTerm]);

  const toggleAddPractitionerModal = () => {
    // Reset edit mode and selected practitioner when toggling the modal
    if (isAddNewPractitionerModelOpen) {
      setEditMode(false);
      setSelectedPractitioner(null);
    }
    setIsAddNewPractitionerModelOpen(!isAddNewPractitionerModelOpen);
  };

  const handleEditClick = (practitioner: PractitionerDto) => {
    setSelectedPractitioner(practitioner);
    setEditMode(true);
    setIsAddNewPractitionerModelOpen(true);
  };

  const handleResetPasswordClick = (practitioner: PractitionerDto) => {
    setSelectedPractitioner(practitioner);
    setIsResetPasswordModalOpen(true);
  };

  const handleDeleteClick = (practitioner: PractitionerDto) => {
    setSelectedPractitionersForDelete([practitioner.id || '']);
    setIsDeleteModalOpen(true);
  };

  const handleMultipleDelete = (selectedRows: any[]) => {
    const practitionerIds = selectedRows.map(row => row.id);
    setSelectedPractitionersForDelete(practitionerIds);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setLoading(true);
      await practitionerApi.deletePractitioners(selectedPractitionersForDelete, currentUser?.user?._id);
      toast.success('Practitioner(s) deleted successfully');
      setIsDeleteModalOpen(false);

      // Refresh the list
      if (practitioners.length === selectedPractitionersForDelete.length && page > 1) {
        // If all practitioners on current page are deleted, go back to previous page
        setPage(page - 1);
      } else {
        fetchPractitioners();
      }
    } catch (error) {
      console.error('Error deleting practitioner(s):', error);
      toast.error('Failed to delete practitioner(s). Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when searching
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePerRowsChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page when changing page size
  };

  const handleAddSuccess = () => {
    fetchPractitioners(); // Refresh the list after adding a new practitioner
  };

  // Define a proper NoDataComponent
  const NoDataComponent = () => (
    <div className="p-4 text-center">
      {loading ? "Loading..." : "No practitioners found."}
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="p-2 sm:p-3 border-b border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title="Practitioners" />
      </div>
      
      {/* Main Content */}
      <div className="flex-1 bg-white shadow-md p-3 sm:p-4 md:p-6 border border-[#E5E5E5] rounded-lg sm:rounded-xl md:rounded-2xl m-2 sm:m-4 md:m-6 flex flex-col gap-3 sm:gap-4">
        {/* Search and Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-2 sm:mb-3">
          {/* Search Bar - Full width on mobile, partial on larger screens */}
          <div className="w-full sm:w-auto sm:flex-1 max-w-full sm:max-w-md">
            <BaseSearchBar
              placeholder="Search...."
              onSearch={handleSearch}
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2 items-center justify-end w-full sm:w-auto">
            <button className="p-2 rounded-md hover:bg-gray-100">
              <FilterIcon />
            </button>
            
            {userRole === "CLINICAL" && (
              <Button
                Icon={<PractitionerWhiteIcon />}
                className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] py-2 px-3 sm:px-4 text-xs sm:text-sm md:text-base rounded-md flex items-center whitespace-nowrap"
                onClick={toggleAddPractitionerModal}
              >
                <span className="hidden xs:inline">Add New</span>
                <span className="inline xs:hidden">Add</span>
                <span className="ml-1">Practitioner</span>
              </Button>
            )}
          </div>
        </div>

        {/* Data Table Container */}
        <div className="overflow-x-auto flex-1 -mx-3 sm:mx-0">
          <div className="min-w-full">
            <BaseDataTable
              customStyles={{
                headRow: {
                  style: {
                    background: "#FCFCFC",
                    color: "#78829D",
                    borderRadius: "5px",
                    fontSize: "12px",
                    fontWeight: "500",
                  },
                },
                headCells: {
                  style: {
                    borderRight: "1px solid #d1d5db",
                    padding: "8px 4px",
                    "&:last-child": {
                      borderRight: "none",
                    },
                  },
                },
                cells: {
                  style: {
                    borderRight: "1px solid #d1d5db",
                    padding: "8px 4px",
                    fontSize: "12px",
                    "&:last-child": {
                      borderRight: "none",
                    },
                  },
                },
                pagination: {
                  style: {
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderTopStyle: "solid",
                    borderTopWidth: "1px",
                    borderTopColor: "#e5e7eb",
                    padding: "12px 4px",
                  },
                },
              }}
              columns={DataListing({
                handleEditClick,
                handleResetPasswordClick,
                handleDeleteClick,
                navigate,
                userRole
              })}
              data={practitioners}
              pagination
              paginationServer
              progressPending={loading}
              paginationTotalRows={totalRows}
              onChangePage={handlePageChange}
              onChangeRowsPerPage={handlePerRowsChange}
              noDataComponent={<NoDataComponent />}
            />
          </div>
        </div>
      </div>

      {/* Modals */}
      {isAddNewPractitionerModelOpen && (
        <PractitionerModel
          isOpen={isAddNewPractitionerModelOpen}
          onClose={toggleAddPractitionerModal}
          practitionerData={editMode ? selectedPractitioner : null}
          onSuccess={handleAddSuccess}
          edit={editMode}
        />
      )}

      {selectedPractitioner && isResetPasswordModalOpen && (
        <ResetPractitionerPasswordModal
          isOpen={isResetPasswordModalOpen}
          onClose={() => setIsResetPasswordModalOpen(false)}
          practitionerId={selectedPractitioner.id || ''}
          practitionerName={`${selectedPractitioner.practice_name}`}
          onSuccess={handleAddSuccess}
        />
      )}

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Practitioner"
        message={`Are you sure you want to delete ${selectedPractitionersForDelete.length > 1 ? 'these practitioners' : 'this practitioner'}?`}
      />
    </div>
  );
};

export default Practitioners;