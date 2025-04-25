import contactUsApi from "@api/contactUsApi";
import { BaseDataTable } from "@components/BaseDataTable";
import { updateLoader } from "@redux/slices/loaderSlice";
import { CalenderRangeIcon } from "@svg";
import { useQuery } from "@tanstack/react-query";
import "flatpickr/dist/themes/airbnb.css";
import { useEffect, useState } from "react";
import Flatpickr from "react-flatpickr";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { DataListing } from "./DataListing";
import BaseSearchBar from "@components/BaseSearch/BaseSearch";

const RequestContacts = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState<
    "all" | "pending" | "approved" | "rejected"
  >("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState<Date[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const api = new contactUsApi();

  const getData = async () => {
    dispatch(updateLoader(true));

    const filters: any = {};

    // Apply status filter
    if (selectedStatus !== "all") {
      filters.status = selectedStatus.toUpperCase();
    }

    // Apply search filter
    if (searchTerm) {
      filters.search = searchTerm;
    }

    // Apply date range filter
    if (dateRange.length >= 1) {
      // Format date helper function
      const formatDate = (date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      // If at least start date is selected
      filters.startDate = formatDate(dateRange[0]);

      // If end date is also selected
      if (dateRange.length === 2) {
        filters.endDate = formatDate(dateRange[1]);
      }
    }

    // Add pagination
    filters.page = page;
    filters.pageSize = pageSize;

    const res = await api.getAllRequest(filters);
    dispatch(updateLoader(false));

    return res;
  };

  const { data: requestData, refetch } = useQuery({
    queryKey: [
      "requestData",
      selectedStatus,
      searchTerm,
      dateRange,
      page,
      pageSize,
    ],
    queryFn: getData,
    // Ensure fresh data is always fetched
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });

  // Update total rows and pages when data changes
  useEffect(() => {
    if (requestData?.data) {
      setTotalRows(requestData.data.total || 0);
      setTotalPages(requestData.data.totalPages || 0);
    }
  }, [requestData]);

  // Trigger refetch when filters change
  useEffect(() => {
    refetch();
  }, [selectedStatus, searchTerm, dateRange, page, pageSize, refetch]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when search changes
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const handlePerRowsChange = (newPerPage: number) => {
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
    setActiveTab("all");
    setSelectedStatus("all");
    setPage(1);
  };

  return (
    <>
      <div className="bg-white shadow-md py-1.5 md:py-2 px-4 md:px-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6">
        <div className="flex flex-wrap gap-3 md:gap-6 py-3">
          {(["all", "pending", "approved", "rejected"] as const).map((tab) => {
            const tabLabel = {
              all: "All Requests",
              pending: "Pending",
              approved: "Approved",
              rejected: "Rejected",
            }[tab];

            return (
              <div
                key={tab}
                className="relative"
                onClick={() => {
                  setActiveTab(tab);
                  setSelectedStatus(tab);
                }}
              >
                <span
                  className={`${
                    activeTab === tab
                      ? "bg-gradient-to-r from-[#3C2998] to-[#A11D43] text-transparent bg-clip-text text-lg md:text-xl cursor-pointer font-medium"
                      : "text-[#474747] text-sm md:text-base cursor-pointer"
                  }`}
                >
                  {tabLabel}
                </span>
                {activeTab === tab && (
                  <div className="absolute bottom-[-10px] left-0 right-0 h-[3px] bg-gradient-to-r from-[#3C2998] to-[#A11D43] rounded-full mt-1"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white shadow-md p-4 md:p-6 border border-[#E5E5E5] rounded-[12px] flex flex-col justify-between mx-2 md:mx-6 my-4 md:my-6">
        <div className="mb-3 flex flex-col md:flex-row gap-4 md:gap-8">
          <div className="w-full md:w-1/2 flex items-center">
            <BaseSearchBar placeholder="Search..." onSearch={handleSearch} />
          </div>
          <div className="flex flex-wrap gap-4">
            <div className="flex gap-2 border border-[#E4E8EE] rounded-[8px] p-3 w-full sm:w-auto">
              <select
                name="option"
                className="font-weight-400 text-[14px] text-[#78829D] w-full"
                value={selectedStatus}
                onChange={(e) => {
                  const value = e.target.value as
                    | "all"
                    | "pending"
                    | "approved"
                    | "rejected";
                  setActiveTab(value);
                  setSelectedStatus(value);
                }}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="flex items-center gap-3 border border-[#E4E8EE] rounded-[8px] p-3 text-[#78829D] text-sm pr-8 w-full sm:w-auto relative">
              <Flatpickr
                options={{ mode: "range", dateFormat: "m/d/Y" }}
                value={dateRange}
                onChange={(date) => handleDateRangeChange(date)}
                render={({ defaultValue, value, ...props }, ref) => (
                  <input
                    {...props}
                    ref={ref}
                    className="focus:outline-none text-xs text-[#78829D] placeholder:text-xs w-full sm:w-[170px]"
                    placeholder="mm/dd/yyyy - mm/dd/yyyy"
                  />
                )}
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
            {(searchTerm ||
              dateRange.length > 0 ||
              selectedStatus !== "all") && (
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
                  color: "#78829D",
                  borderRadius: "4px",
                  fontSize: "18px",
                  fontWeight: "500",
                  minHeight: "32px",
                },
              },
              headCells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "8px 10px",
                },
              },
              cells: {
                style: {
                  borderRight: "1px solid #d1d5db",
                  "&:last-child": { borderRight: "none" },
                  padding: "8px 10px",
                  color: "#4B5675",
                  fontSize: "14px",
                },
              },
              rows: {
                style: {
                  minHeight: "45px",
                  "&:hover": { backgroundColor: "#f9fafb" },
                },
              },
              pagination: {
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px",
                },
              },
            }}
            columns={DataListing({ navigate })}
            data={
              requestData?.data?.items &&
              Array.isArray(requestData?.data?.items)
                ? requestData?.data?.items
                : []
            }
            // Pagination properties
            pagination
            paginationServer
            paginationTotalRows={totalRows}
            onChangePage={handlePageChange}
            onChangeRowsPerPage={handlePerRowsChange}
          />
        </div>
      </div>
    </>
  );
};

export default RequestContacts;
