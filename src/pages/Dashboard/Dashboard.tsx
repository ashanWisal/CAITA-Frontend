import { useEffect, useState } from "react";
import { DashboardCard } from "@pages/DasboardCard";
import { Header } from "@components/Header";
import { LineChart } from "@components/LineChart";
import clinicalApi from "@api/clinicalApi";
export interface WeeklyCAITAStats {
  day: string;
  usage: number;
}
const Dashboard = () => {
  interface DashboardData {
    caitaUsed: number;
    totalClients: number;
    newClients: number;
    activeClients: number;
    caitaUsedPercentage: number;
    totalClientsPercentage: number;
    newClientsPercentage: number;
    activeClientsPercentage: number;
    monthlyStats: Array<{ month: string; clients: number }>;
    weeklyCAITAStats: Array<WeeklyCAITAStats>;
  }
  const [dashboardData, setDashboardData] = useState<DashboardData>({
    caitaUsed: 0,
    totalClients: 0,
    newClients: 0,
    activeClients: 0,
    caitaUsedPercentage: 0,
    totalClientsPercentage: 0,
    newClientsPercentage: 0,
    activeClientsPercentage: 0,
    monthlyStats: [],
    weeklyCAITAStats: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setIsLoading(true);
        const api = new clinicalApi();
        const response = await api.getDashboardStats();

        console.log("Dashboard data response:", response);

        if (response && response.success) {
          setDashboardData({
            caitaUsed: response.data.caitaUsed || 0,
            totalClients: response.data.totalClients || 0,
            newClients: response.data.newClients || 0,
            activeClients: response.data.activeClients || 0,
            caitaUsedPercentage: response.data.caitaUsedPercentage || 0,
            totalClientsPercentage: response.data.totalClientsPercentage || 0,
            newClientsPercentage: response.data.newClientsPercentage || 0,
            activeClientsPercentage: response.data.activeClientsPercentage || 0,
            monthlyStats: response.data.monthlyStats || [],
            weeklyCAITAStats: response.data.weeklyCAITAStats || [],
          });
        }
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
<<<<<<< Updated upstream
      <div className="sticky top-0 z-10 p-2 border-b-[0.5px] border-[#111827]/10 bg-white shadow-sm">
        <Header title={"Dashboard"} isSearchBar={true} />
      </div>
=======
      {/* <div className="sticky top-0 z-10 p-2 border-b-[0.5px] border-[#111827]/10 bg-white shadow-sm">
        <Header title={"Dashboard"} isSearchBar={true} />
      </div> */}
>>>>>>> Stashed changes
      <div className="flex-1 px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <DashboardCard
            label="CAITA Used"
            value={dashboardData.caitaUsed}
            percentage={dashboardData.caitaUsedPercentage}
            loading={isLoading}
          />
          <DashboardCard
            label="Total Clients"
            value={dashboardData.totalClients}
            percentage={dashboardData.totalClientsPercentage}
            iconSize={20}
            loading={isLoading}
          />
          <DashboardCard
            label="New Clients"
            value={dashboardData.newClients}
            percentage={dashboardData.newClientsPercentage}
            loading={isLoading}
          />
          <DashboardCard
            label="Active Clients"
            value={dashboardData.activeClients}
            percentage={dashboardData.activeClientsPercentage}
            loading={isLoading}
          />
        </div>

<<<<<<< Updated upstream
=======
        {/* Chart section with responsive sizing */}
>>>>>>> Stashed changes
        <div className="mt-4 sm:mt-5 md:mt-6">
          <div className="w-full bg-white rounded-lg shadow p-3 sm:p-4 md:p-6">
            <LineChart
              weeklyStats={dashboardData.weeklyCAITAStats}
              loading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
//"@ckeditor/ckeditor5-build-classic": "^41.4.2",
//"@ckeditor/ckeditor5-react": "^9.5.0",