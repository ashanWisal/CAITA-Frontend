import { useEffect, useState } from "react";
import { DashboardCard } from "@pages/DasboardCard";
 import { LineChart } from "@components/LineChart";
import clinicalApi from "@api/clinicalApi";
import { ClinicianCard } from "@pages/ClinicianCard";
import { useSelector } from "react-redux";
import { RootState } from "@redux/store";
import { AdminApi } from "@api/adminApi";

export interface WeeklyCAITAStats {
  day: string;
  usage: number;
}

const Dashboard = () => {
  const userInfo = useSelector(
    (state: RootState) => state.user_store?.user_info
  );
  const userRole = userInfo?.role;
  const clientsLabel = userRole === "SUPER_ADMIN" ? "Clinicians" : "Clients";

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
      setIsLoading(true);
      try {
        let response;
        if (userRole === "SUPER_ADMIN") {
          const adminApi = new AdminApi();
          response = await adminApi.getAdminDashboardStats();
        } else {
          const api = new clinicalApi();
          response = await api.getDashboardStats();
        }

 
        if (response && response.success) {
          if (userRole === "SUPER_ADMIN") {
             setDashboardData({
              caitaUsed: response.data.messageCounts || 0, 
              totalClients: response.data.totalClinicals || 0, 
              newClients: response.data.newClinicals || 0, 
              activeClients: response.data.activeClinicals || 0, 
              caitaUsedPercentage: response.data.messageCountPercentage || 0,
              totalClientsPercentage: response.data.totalClinicalsPercentage || 0,
              newClientsPercentage: response.data.newClinicalsPercentage || 0,
              activeClientsPercentage: response.data.activeClinicalsPercentage || 0,
              monthlyStats:
                response.data.monthlyClinicalStats?.map((stat: { month: string; clinicals: number }) => ({
                  month: stat.month,
                  clients: stat.clinicals, 
                })) || [],
              weeklyCAITAStats: response.data.weeklyCAITAStats || [],
            });
          } else {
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
        }
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardStats();
  }, [userRole]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="flex-1 px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <DashboardCard
            label="CAITA Used"
            value={dashboardData.caitaUsed}
            percentage={dashboardData.caitaUsedPercentage}
            loading={isLoading}
          />
          <DashboardCard
            label={`Total ${clientsLabel}`}
            value={dashboardData.totalClients}
            percentage={dashboardData.totalClientsPercentage}
            iconSize={20}
            loading={isLoading}
          />
          <DashboardCard
            label={`New ${clientsLabel}`}
            value={dashboardData.newClients}
            percentage={dashboardData.newClientsPercentage}
            loading={isLoading}
          />
          <DashboardCard
            label={`Active ${clientsLabel}`}
            value={dashboardData.activeClients}
            percentage={dashboardData.activeClientsPercentage}
            loading={isLoading}
          />
        </div>

        <div className="mt-4 sm:mt-5 md:mt-6">
          <div className="w-full flex flex-col lg:flex-row gap-4">
            <div
              className={`w-full ${
                userRole === "SUPER_ADMIN" ? "lg:w-8/12" : "lg:w-full"
              }`}
            >
              <LineChart
                weeklyStats={dashboardData.weeklyCAITAStats}
                loading={isLoading}
              />
            </div>

            {userRole === "SUPER_ADMIN" && (
              <div className="w-full lg:w-4/12">
                <ClinicianCard />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;