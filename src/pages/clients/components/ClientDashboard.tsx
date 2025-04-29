import { LineChart } from "@components/LineChart";
import { VacationModeApi } from "@pages/vactionMode/api/vacationModeApi";
import { RootState } from "@redux/store";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { DashboardStatsResponse } from "../types/index.type";
import VacationModeAlert from "./VacationModeAlert";
import clinicalApi from "@api/clinicalApi";
import { Header } from "@components/Header";
import MoodTracker from "@components/MoodTracker/MoodTracker";

const ClientDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [vacationMode, setVacationMode] = useState({
    enabled: false,
    startDate: "",
    returnDate: "",
    message: "",
    clinicalName: "",
  });
  const [stats, setStats] = useState<DashboardStatsResponse | null>(null);

  // Get current user data from Redux store
  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const clinicalId = currentUser?.user?.clinicalId;
  const vacationModeApi = new VacationModeApi();
  const ClinicalApi = new clinicalApi();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch dashboard stats
        const statsResponse = await ClinicalApi.getClientDashboardStats();
        if (statsResponse?.success) {
          setStats(statsResponse);
        } else {
          toast.error(statsResponse?.message || "Failed to load dashboard data");
        }

        // Check if client has a clinical user, but don't try to fetch clinician details
        if (clinicalId) {
          // Only fetch vacation mode settings, don't try to get clinician details
          const vacationResponse =
            await vacationModeApi.getVacationModeSettings(clinicalId);

          if (vacationResponse.success && vacationResponse.data) {
            // Just use "Your clinician" instead of trying to get the actual name
            setVacationMode({
              enabled: vacationResponse?.data?.enabled,
              startDate: new Date(
                vacationResponse?.data?.startDate
              ).toLocaleDateString(),
              returnDate: new Date(
                vacationResponse?.data?.returnDate
              ).toLocaleDateString(),
              message: vacationResponse?.data?.message || "",
              clinicalName: "Your clinician", // Use generic name to avoid additional API calls
            });
          }
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast.error("Error loading dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [clinicalId]);

  return (
    <>
      <div className=" p-4 py-6">

        {/* Vacation Mode Alert - shown only if enabled */}
        <div className="mt-3">
          {vacationMode?.enabled && (
            <VacationModeAlert
              clinicalName={vacationMode?.clinicalName}
              startDate={vacationMode?.startDate}
              returnDate={vacationMode?.returnDate}
              message={vacationMode?.message}
            />
          )}
        </div>


         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="col-span-1 md:col-span-2">
            <LineChart
              weeklyStats={stats?.data?.weeklyCAITAStats || []}
              loading={loading}
            />
          </div>
          <div className="col-span-1 md:col-span-2">
            <LineChart
              weeklyStats={[
                { day: "Mon", usage: 0 },
                { day: "Tue", usage: 1 },
                { day: "Wed", usage: 2 },
                { day: "Thu", usage: 3 },
                { day: "Fri", usage: 4 },
                { day: "Sat", usage: 2 },
                { day: "Sun", usage: 1 },
              ]}
              loading={false}
              customYAxisLabels={["😭", "😢", "😐", "😊", "😄"]}
              chartType="mood"
            />
          </div>
        </div>
        <div className="mt-6">
          <MoodTracker />
        </div>
      </div>
    </>
  );
};

export default ClientDashboard;
