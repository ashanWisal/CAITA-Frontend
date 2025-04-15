// import { PractitionerApi } from "@api/practitonerApi";
// import {PractitionerApi} from "../../api/practitonerApi"
import { BaseDataTable } from "@components/BaseDataTable";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { Button } from "@components/common";
import { Header } from "@components/Header/";
import { ConfirmModal } from "@components/Modals/ConfirmModal/ConfirmModal";
// import { PractitionerModel } from "@components/Modals/PractitionerModel";
import ResetPractitionerPasswordModal from "@components/Modals/ResetPractitionerPasswordModal/ResetPractitionerPasswordModal";
// import { DataListing } from "@components/Practitioner/DataListing";
import { CreatePractitionerDto } from "@dto/Practitioner.dto";
import { RootState } from "@redux/store";
import { FilterIcon, PractitionerWhiteIcon } from "@svg";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { DataListing } from "./components/DataListing";
import { PractitionerModel } from "./modals";
import { PractitionerApi } from "./api/practitonerApi";
// import { PractitionerModel } from "./PractitionerModel";
// import { DataListing } from "../../";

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
  const [practitioners, setPractitioners] = useState<CreatePractitionerDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPractitioner, setSelectedPractitioner] = useState<CreatePractitionerDto | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [selectedPractitionersForDelete, setSelectedPractitionersForDelete] = useState<string[]>([]);

  const dispatch = useDispatch();

  // Get current user data from Redux store
  const currentUser = useSelector((state: RootState) => state.user_store?.user_info);
  const userRole = currentUser?.role;


  // console.log("kkk", practitionerData);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const api = new PractitionerApi();
  //       const data = await api.getAllPractitioner();
  //       setPractitionerData(data);
  //     } catch (error) {
  //       console.log("error is ", error);
  //     }
  //   };

  //   fetchData();
  // }, []);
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
  const mapBackendToPractitionerProps = (backendData: BackendPractitionerData[]): CreatePractitionerDto[] => {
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

  const handleEditClick = (practitioner: CreatePractitionerDto) => {
    setSelectedPractitioner(practitioner);
    setEditMode(true);
    setIsAddNewPractitionerModelOpen(true);
  };

  const handleResetPasswordClick = (practitioner: CreatePractitionerDto) => {
    setSelectedPractitioner(practitioner);
    setIsResetPasswordModalOpen(true);
  };

  const handleDeleteClick = (practitioner: CreatePractitionerDto) => {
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
    <div>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Practitioners"} />
      </div>
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between m-6">
        <div className="mb-3 flex justify-between">
          <BaseSearchBar
            placeholder="Search...."
            onSearch={handleSearch}
          />
          <div className="flex gap-2">
            <FilterIcon />
            {userRole === "CLINICAL" && (
              <Button
                Icon={<PractitionerWhiteIcon />}
                className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
                onClick={toggleAddPractitionerModal}
              >
                Add New Practitioner
              </Button>
            )}
          </div>
        </div>

        {/* DataTable component with integrated TypeScript fixes */}
        <BaseDataTable
          customStyles={{
            headRow: {
              style: {
                background: "#FCFCFC",
                color: "#78829D",
                borderRadius: "5px",
                fontSize: "14px",
                fontWeight: "500",
              },
            },
            headCells: {
              style: {
                borderRight: "1px solid #d1d5db",
                "&:last-child": {
                  borderRight: "none",
                },
              },
            },
            cells: {
              style: {
                borderRight: "1px solid #d1d5db",
                "&:last-child": {
                  borderRight: "none",
                },
              },
            },
            pagination: {
              style: {
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                borderTopStyle: "solid",
                borderTopWidth: "1px",
                borderTopColor: "#e5e7eb",
                padding: "16px 0",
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
          practitionerName={`${selectedPractitioner.firstName} ${selectedPractitioner.lastName}`}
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
