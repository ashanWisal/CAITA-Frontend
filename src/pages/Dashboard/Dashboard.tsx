import { useEffect, useState } from "react";
import { DashboardCard } from "@pages/DasboardCard";
import { Header } from "@components/Header";
import { LineChart } from "@components/LineChart";
import clinicalApi from "@api/clinicalApi";

// Define the weekly stats interface to share between components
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
    <>
      <div className="p-2 border-b-[0.5px] border-[#111827]/10 bg-white">
        <Header title={"Dashboard"} isSearchBar={true} />
      </div>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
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

      <div className="flex gap-2 w-full p-6">
        <div className="w-full">
          <LineChart 
            weeklyStats={dashboardData.weeklyCAITAStats} 
            loading={isLoading}
          />
        </div>
      </div>
    </>
  );
};

export default Dashboard;