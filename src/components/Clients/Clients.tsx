import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ClientWhiteIcon, FilterIcon } from "@svg";
import { Button } from "@components/common";
import { Header } from "@components/Header/";
import { DataListing } from "./DataListing";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { BaseDataTable } from "@components/BaseDataTable";
import AddNewCLientModel from "@components/Modals/AddNewClient/AddNewCLientModel";
import { clientApi } from "@api/clientApi";
import { ClientDataProps, CreateClientDto } from "./dtos/Client.dto";
const Clients = () => {
  const [isAddNewClientModelOpen, setisAddNewClientModelOpen] = useState(false);
  const [clients, setClients] = useState<CreateClientDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalRows, setTotalRows] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<CreateClientDto | null>(null);
  const [editMode, setEditMode] = useState(false);

  
  const navigate = useNavigate();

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
        setTotalRows(response.data.totalItems || response.data.items.length);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };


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
  }

  
  // Transform backend data to match ClientDataProps format
  const mapBackendToClientProps = (backendData: BackendClientData[]): CreateClientDto[] => {
    return backendData.map(client => {
      // Here we're explicitly casting the gender to the expected type
      // Since we know the backend is sending the correct values
      const typedGender = client.gender as "male" | "female" | "other";
      
      return {
        id: client._id,
        firstName: client.firstName,
        lastName: client.lastName,
        email: client.email,
        phoneNumber: client.phoneNumber,
        dob: client.dob,
        gender: typedGender,
        password: '',                
        confirmPassword: '',
        profilePicture: client.profilePicture || ''
      };
    });
  };

  // Helper function to calculate age from DOB
  const calculateAge = (dob: string | undefined): number => {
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

  // Fetch clients when component mounts or when page/pageSize/searchTerm changes
  useEffect(() => {
    fetchClients();
  }, [page, pageSize, searchTerm]);

  const BaseAssignModel = () => {
    setisAddNewClientModelOpen(!isAddNewClientModelOpen);
  };
  
  const handleEditClick = (client: CreateClientDto) => {
  setSelectedClient(client);
  setEditMode(true);
  BaseAssignModel();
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
    fetchClients(); // Refresh the list after adding a new client
  };

  return (
    <div>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header isSearchBar={false} title={"Clients"} />
      </div>
      <div className="bg-white shadow-md p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between m-6">
        <div className="mb-3 flex justify-between">
          <BaseSearchBar 
            placeholder="Search...." 
            onSearch={handleSearch}
          />
          <div className="flex gap-2">
            <FilterIcon />
            <Button
              Icon={<ClientWhiteIcon />}
              className="text-white bg-gradient-to-r from-[#6A0DAD] to-[#B22222] cursor-pointer py-[10px]"
              onClick={BaseAssignModel}
            >
              Add New Client 
            </Button>
          </div>
        </div>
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
                justifyContent: "space-between",
                width: "100%",
              },
            },
          }}
          columns={DataListing({ handleEditClick, navigate })}
          data={clients}
          pagination
          paginationServer
          progressPending={loading}
          paginationTotalRows={totalRows}
          onChangePage={handlePageChange}
          onChangeRowsPerPage={handlePerRowsChange}
        />
      </div>
      
      <AddNewCLientModel
        isOpen={isAddNewClientModelOpen}
        onClose={BaseAssignModel}
        heading={editMode ? "Edit Client" : "Add New Client"}
        clientData={editMode ? selectedClient : null} // Now valid
        onSuccess={handleAddSuccess}
        edit={editMode} // Optional: if you need to distinguish modes
      />
    </div>
  );
};

export default Clients;