import { AdminApi } from "@api/adminApi";
import { BaseDataTable } from "@components/BaseDataTable";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";
import { DataListing } from "@pages/clinicians/components/DataListing";
import { CalenderRangeIcon } from "@svg";
import "flatpickr/dist/themes/airbnb.css";
import { useEffect, useState } from "react";
import Flatpickr from "react-flatpickr";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import StatusChangeModal from "./components/StatusChangeModal";
import { ClinicalDto } from "./dtos/Clinical.dto";
import { ClientStatus } from "./types/index.types";

interface ClinicianFilter {
  search?: string;
  status?: ClientStatus;
  start_date?: string;
  end_date?: string;
}


enum tabTypeEnum{
  ALL="all",
  ACTIVE="active",
  IN_ACTIVE="inactive"
}

const Clinicians = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [page_size, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeTab, setActiveTab] = useState<tabTypeEnum>(
    tabTypeEnum.ALL
  );
  const [clinicians, setClinicians] = useState<ClinicalDto[]>([]);

  const [dateRange, setDateRange] = useState<Date[]>([]);

  // Modal state
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [selectedClinician, setSelectedClinician] =
    useState<ClinicalDto | null>(null);
  const [targetStatus, setTargetStatus] = useState<ClientStatus>(
    ClientStatus.ACTIVE
  );

  const adminApi = new AdminApi();
  const navigate = useNavigate();

  const tabs: { key: tabTypeEnum; label: string }[] = [
    { key: tabTypeEnum.ALL, label: "All Clinicians" },
    { key: tabTypeEnum.ACTIVE, label: "Active" },
    { key:  tabTypeEnum.IN_ACTIVE, label: "Inactive" },
  ];

  const fetchClinical = async () => {
    try {
      setIsLoading(true);
      let filter: ClinicianFilter = searchTerm ? { search: searchTerm } : {};

      // Set status filter based on active tab
      if (activeTab === "active") {
        filter = { ...filter, status: ClientStatus.ACTIVE };
      } else if (activeTab === "inactive") {
        filter = { ...filter, status: ClientStatus.INACTIVE };
      }

      // Format date helper function
      const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      // Add date filters - handles single date selection
      if (dateRange.length >= 1) {
        // If at least start date is selected
        filter.start_date = formatDate(dateRange[0]);

        // If end date is also selected
        if (dateRange.length === 2) {
          filter.end_date = formatDate(dateRange[1]);
        }
      }

      console.log(
        `Fetching clinicians with page=${page}, page_size=${page_size}, filters:`,
        filter
      );

      const response = await adminApi.getAllClinicians(filter, page, page_size);

      const clinicianDtos = response.data.items.map((item: any) =>
        ClinicalDto.fromApiResponse(item)
      );

      setClinicians(clinicianDtos);
      setTotalRows(response.data.total);
      setTotalPages(response.data.totalPages);

      console.log(
        `Received ${clinicianDtos.length} clinicians (page ${response.data.page} of ${response.data.totalPages})`
      );
    } catch (error) {
      console.error("Error fetching clinicians:", error);
      toast.error("Failed to fetch clinicians");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when search changes
  };

  const handleTabChange = (tab: tabTypeEnum) => {
    setActiveTab(tab);
    setPage(1); // Reset to first page when tab changes
  };

  const handlePageChange = (newPage: number) => {
    console.log(`Changing to page ${newPage}`);
    setPage(newPage);
  };

  const handlePerRowsChange = (newPerPage: number) => {
    console.log(`Changing page size to ${newPerPage}`);
    setPageSize(newPerPage);
    setPage(1); // Reset to first page when page size changes
  };

  const handleDateRangeChange = (date: Date[]) => {
    setDateRange(date);
    setPage(1); // Reset to first page when date range changes
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setDateRange([]);
    setActiveTab(tabTypeEnum.ALL);
    setPage(1);
  };

  const handleStatusChange = (clinician: ClinicalDto, isActive: boolean) => {
    setSelectedClinician(clinician);
    setTargetStatus(isActive ? ClientStatus.ACTIVE : ClientStatus.INACTIVE);
    setShowStatusModal(true);
  };

  const confirmStatusChange = async (params: {
    _id: string;
    status: ClientStatus;
    reason_to_inactive?: string;
  }) => {
    try {
      setIsLoading(true);

      // Validate required fields before making the API call
      if (!params._id) {
        toast.error("Missing clinician ID");
        return;
      }

      console.log("Sending payload to API:", JSON.stringify(params));

      const response = await adminApi.updateClinicalStatus(params);

      if (response.success) {
        toast.success(response.message || "Status updated successfully");
        fetchClinical(); // Refresh the data
      } else {
        toast.error(response.message || "Failed to update status");
      }
    } catch (error: any) {
      console.error("Error updating status:", error);

      // Handle specific error types
      const errorMessage =
        error.response?.data?.message ||
        "Failed to update status. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
      setShowStatusModal(false);
    }
  };

  useEffect(() => {
    fetchClinical();
  }, [page, page_size, searchTerm, activeTab, dateRange]);

  return (
    <>
      <div className="bg-white shadow-md py-2 md:py-4 px-4 md:px-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6">
        <div className="flex flex-wrap gap-3 md:gap-6">
          {tabs.map(({ key, label }) => (
            <div
              key={key}
              className="relative"
              onClick={() => handleTabChange(key)}
            >
              <span
                className={`${
                  activeTab === key
                    ? "bg-gradient-to-r from-[#3C2998] to-[#A11D43] text-transparent bg-clip-text text-lg md:text-xl cursor-pointer font-medium"
                    : "text-[#474747] text-sm md:text-base cursor-pointer"
                }`}
              >
                {label}
              </span>
              {activeTab === key && (
                <div className="absolute bottom-[-10px] left-0 right-0 h-[3px] bg-gradient-to-r from-[#3C2998] to-[#A11D43] rounded-full mt-1"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white shadow-md p-4 md:p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6 my-4 md:my-6">
        <div className="mb-3 flex flex-col md:flex-row gap-4 md:gap-8">
          <div className="w-full md:w-1/2 flex items-center">
            <BaseSearchBar placeholder="Search...." onSearch={handleSearch} />
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2 border border-[#E4E8EE] rounded-[8px] p-3 w-full sm:w-auto">
              <select
                name="status"
                className="font-weight-400 text-[14px] text-[#78829D] w-full"
                onChange={(e) => {
                  const value = e.target.value as tabTypeEnum;
                  handleTabChange(value);
                }}
                value={activeTab}
              >
                <option value="all">All Clinicians</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex items-center gap-3 border border-[#E4E8EE] rounded-[8px] p-3 text-[#78829D] text-sm pr-8 w-full sm:w-auto relative">
              <Flatpickr
                options={{ mode: "range", dateFormat: "m/d/Y" }}
                value={dateRange}
                onChange={(date) => handleDateRangeChange(date)}
                render={({ defaultValue, value, ...props }, ref) => {
                  return (
                    <input
                      {...props}
                      ref={ref}
                      className="focus:outline-none text-xs text-[#78829D] placeholder:text-xs w-full lg:w-[170px]"
                      placeholder="mm/dd/yyyy - mm/dd/yyyy"
                    />
                  );
                }}
              />
              <CalenderRangeIcon />
              {dateRange.length > 0 && (
                <button
                  className="absolute right-2 text-gray-500 hover:text-red-500"
                  onClick={() => setDateRange([])}
                  title="Clear dates"
                >
                  ✕
                </button>
              )}
            </div>
            {(searchTerm || dateRange.length > 0 || activeTab !== "all") && (
              <button
                onClick={handleClearFilters}
                className="text-sm text-[#A11D43] hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Pagination info */}
        <div className="mb-2 text-sm text-gray-500">
          Page {page} of {totalPages} ({totalRows} total records)
        </div>

        <div className="overflow-x-auto">
          <BaseDataTable
            customStyles={{
              headRow: {
                style: {
                  background: "#FCFCFC",
                  color: "#4B5675",
                  fontSize: "13px",
                  fontWeight: "600",
                  minHeight: "36px",
                },
              },
              headCells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "6px 8px",
                },
              },
              cells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "4px 6px",
                  color: "#4B5675",
                  fontSize: "11px",
                },
              },
              rows: {
                style: {
                  minHeight: "32px",
                  "&:hover": { backgroundColor: "#f9fafb" },
                },
              },
              pagination: {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "4px",
                },
              },
            }}
            columns={DataListing({
              navigate,
              clinicians,
              onStatusChange: handleStatusChange,
            })}
            data={clinicians}
            progressPending={isLoading}
            // Pagination properties
            pagination
            paginationServer
            paginationTotalRows={totalRows}
            onChangePage={handlePageChange}
            onChangeRowsPerPage={handlePerRowsChange}
          />
        </div>
      </div>

      {/* Status Change Modal */}
      <StatusChangeModal
        isOpen={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        clinician={selectedClinician}
        onConfirm={confirmStatusChange}
        targetStatus={targetStatus}
      />
    </>
  );
};

export default Clinicians;
