import { ClientApi } from "@pages/clients/api/clientApi";
import { BaseDataTable } from "@components/BaseDataTable";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { Button } from "@components/common";
import { Header } from "@components/Header/";
import { ConfirmModal } from "@components/Modals/ConfirmModal/ConfirmModal";
import { RootState } from "@redux/store";
import { ClientWhiteIcon, FilterIcon } from "@svg";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { DataListing } from "./components/DataListing";
import { CreateClientDto } from "./dtos/Client.dto";
import { AddNewClientModel } from "./modals/AddClientModal";
import ResetClientPasswordModal from "./modals/ResetClientPasswordModal";

// Define the interface for backend client data
interface BackendClientData {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  gender: string;
  status: string;
  profilePicture?: string;
  lastVisitAt?: Date | string;
  clinicalId?: string;
  isActive?: string | boolean;
}

const Clients = () => {
  const [isAddNewClientModelOpen, setIsAddNewClientModelOpen] = useState(false);
  const [isResetPasswordModalOpen, setIsResetPasswordModalOpen] =
    useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [clients, setClients] = useState<CreateClientDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<CreateClientDto | null>(
    null
  );
  const [editMode, setEditMode] = useState(false);
  const [selectedClientsForDelete, setSelectedClientsForDelete] = useState<
    string[]
  >([]);

  // Get current user data from Redux store
  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = currentUser?.role;

  const navigate = useNavigate();
  const clientApi = new ClientApi();

  // Function to fetch clients
  const fetchClients = async () => {
    try {
      setLoading(true);
      // Add search filter if there's a search term
      const filters = searchTerm ? { search: searchTerm } : {};
      const response = await clientApi.getAllClients(filters, page, pageSize);

      if (response.success) {
        // Transform the data to match your expected format
        const formattedClients = mapBackendToClientProps(response.data.items);
        setClients(formattedClients);

        // FIX: Use response.data.total instead of totalItems
        setTotalRows(response.data.total || 0);

        console.log("Total rows:", response.data.total);
        console.log("Current page:", page);
        console.log("Total pages:", response.data.totalPages);
      }
    } catch (error) {
      console.error("Error fetching clients:", error);
      toast.error("Failed to fetch clients. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Transform backend data to match ClientDataProps format
  const mapBackendToClientProps = (
    backendData: BackendClientData[]
  ): CreateClientDto[] => {
    return backendData.map((client) => {
      // Here we're explicitly casting the gender to the expected type
      const typedGender = client.gender as "male" | "female" | "other";

      // Convert isActive to boolean
      let isActive: boolean = true;
      if (client.isActive !== undefined) {
        isActive =
          typeof client.isActive === "string"
            ? client.isActive.toLowerCase() === "true"
            : Boolean(client.isActive);
      }

      return {
        id: client._id,
        firstName: client.firstName,
        lastName: client.lastName,
        email: client.email,
        phoneNumber: client.phoneNumber,
        dob: client.dob,
        gender: typedGender,
        password: "",
        confirmPassword: "",
        profilePicture: client.profilePicture || "",
        clinicalId: client.clinicalId,
        isActive: isActive,
      };
    });
  };

  // Fetch clients when component mounts or when page/pageSize/searchTerm changes
  useEffect(() => {
    fetchClients();
  }, [page, pageSize, searchTerm]);

  const toggleAddClientModal = () => {
    // Reset edit mode and selected client when toggling the modal
    if (isAddNewClientModelOpen) {
      setEditMode(false);
      setSelectedClient(null);
    }
    setIsAddNewClientModelOpen(!isAddNewClientModelOpen);
  };

  const handleEditClick = (client: CreateClientDto) => {
    setSelectedClient(client);
    setEditMode(true);
    setIsAddNewClientModelOpen(true);
  };

  const handleResetPasswordClick = (client: CreateClientDto) => {
    setSelectedClient(client);
    setIsResetPasswordModalOpen(true);
  };

  const handleDeleteClick = (client: CreateClientDto) => {
    setSelectedClientsForDelete([client.id || ""]);
    setIsDeleteModalOpen(true);
  };

  const handleMultipleDelete = (selectedRows: any[]) => {
    const clientIds = selectedRows.map((row) => row.id);
    setSelectedClientsForDelete(clientIds);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setLoading(true);
      await clientApi.deleteClients(
        selectedClientsForDelete,
        currentUser?.user?._id
      );
      toast.success("Client(s) deleted successfully");
      setIsDeleteModalOpen(false);

      // Refresh the list
      if (clients.length === selectedClientsForDelete.length && page > 1) {
        // If all clients on current page are deleted, go back to previous page
        setPage(page - 1);
      } else {
        fetchClients();
      }
    } catch (error) {
      console.error("Error deleting client(s):", error);
      toast.error("Failed to delete client(s). Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when searching
  };

  const handlePageChange = (newPage: number) => {
    console.log("Changing to page:", newPage);
    setPage(newPage);
  };

  const handlePerRowsChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1); // Reset to first page when changing page size
  };

  const handleAddSuccess = () => {
    fetchClients(); // Refresh the list after adding a new client
  };

  // Define a proper NoDataComponent
  const NoDataComponent = () => (
    <div className="p-4 text-center">
      {loading ? "Loading..." : "No clients found."}
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      {/* <div className="p-2 sm:p-3 border-b border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title="Clients" />
      </div> */}

      {/* Main Content */}
      <div className="flex-1 bg-white shadow-md p-3 sm:p-4 md:p-6 border border-[#E5E5E5] rounded-lg sm:rounded-xl md:rounded-2xl m-2 sm:m-4 md:m-6 flex flex-col gap-3 sm:gap-4">
        {/* Search and Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-2 sm:mb-3">
          {/* Search Bar - Full width on mobile, partial on larger screens */}
          <div className="w-full sm:w-auto sm:flex-1 max-w-full sm:max-w-md">
            <BaseSearchBar placeholder="Search...." onSearch={handleSearch} />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 items-center justify-end w-full sm:w-auto">
            <button className="p-1.5 sm:p-2 rounded-md hover:bg-gray-100 flex items-center justify-center">
              <div className="transform scale-75 sm:scale-90 md:scale-100 origin-center">
                <FilterIcon />
              </div>
            </button>

            {userRole === "CLINICAL" && (
              <Button
                Icon={<ClientWhiteIcon />}
                className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] py-2 px-3 sm:px-4 text-xs sm:text-sm md:text-base rounded-md flex items-center whitespace-nowrap"
                onClick={toggleAddClientModal}
                type="submit"
              >
                <span className="inline">Add New Clients</span>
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
                userRole,
              })}
              data={clients}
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
      {isAddNewClientModelOpen && (
        <AddNewClientModel
          isOpen={isAddNewClientModelOpen}
          onClose={toggleAddClientModal}
          clientData={editMode ? selectedClient : null}
          onSuccess={handleAddSuccess}
          edit={editMode}
        />
      )}

      {selectedClient && isResetPasswordModalOpen && (
        <ResetClientPasswordModal
          isOpen={isResetPasswordModalOpen}
          onClose={() => setIsResetPasswordModalOpen(false)}
          clientId={selectedClient.id || ""}
          clientName={`${selectedClient.firstName} ${selectedClient.lastName}`}
          onSuccess={handleAddSuccess}
        />
      )}

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Client"
        message={`Are you sure you want to delete ${
          selectedClientsForDelete.length > 1 ? "these clients" : "this client"
        }?`}
      />
    </div>
  );
};

export default Clients;
