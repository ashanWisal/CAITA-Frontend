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
import { MoodApi } from "@api/moodApi"; // 👈 Mood API import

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
  const [moodStats, setMoodStats] = useState<{ day: string; usage: number }[]>([]); // 👈 Mood stats state

  const currentUser = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const clinicalId = currentUser?.user?.clinicalId;

  const vacationModeApi = new VacationModeApi();
  const ClinicalApi = new clinicalApi();
  const moodApi = new MoodApi(); // 👈 Initialize MoodApi

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch general dashboard stats
        const statsResponse = await ClinicalApi.getClientDashboardStats();
        if (statsResponse?.success) {
          setStats(statsResponse);
        } else {
          toast.error(statsResponse?.message || "Failed to load dashboard data");
        }

        // Fetch mood stats
        const moodStatsResponse = await moodApi.getWeeklyMoodStats();
        if (moodStatsResponse?.success) {
          const normalizedMoodStats = moodStatsResponse.data.weeklyStats.map(
            (entry: { day: string; usage: number | null }) => ({
              day: entry.day,
              usage: entry.usage ?? 0, // Convert null to 0
            })
          );
          setMoodStats(normalizedMoodStats);
        } else {
          toast.error(moodStatsResponse?.message || "Failed to load mood stats");
        }

        // Vacation mode settings
        if (clinicalId) {
          const vacationResponse = await vacationModeApi.getVacationModeSettings(clinicalId);

          if (vacationResponse.success && vacationResponse.data) {
            setVacationMode({
              enabled: vacationResponse?.data?.enabled,
              startDate: new Date(vacationResponse?.data?.startDate).toLocaleDateString(),
              returnDate: new Date(vacationResponse?.data?.returnDate).toLocaleDateString(),
              message: vacationResponse?.data?.message || "",
              clinicalName: "Your clinician",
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
      <div className="p-4 py-6">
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

        {/* Charts Section */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* General Dashboard Stats Chart (if any) */}
          <div className="col-span-1 md:col-span-2">
            <LineChart
              weeklyStats={stats?.data?.weeklyCAITAStats || []}
              loading={loading}
            />
          </div>

          {/* Mood Stats Chart */}
          <div className="col-span-1 md:col-span-2">
            <LineChart
              weeklyStats={moodStats}
              loading={loading}
              customYAxisLabels={["😭", "😢", "😐", "😊", "😄"]}
              chartType="mood"
            />
          </div>
        </div>

        {/* Mood Tracker Modal */}
        <div className="mt-6">
          <MoodTracker />
        </div>
      </div>
    </>
  );
};

export default ClientDashboard;
