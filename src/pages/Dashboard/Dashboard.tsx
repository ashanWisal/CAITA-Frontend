import React, { useState, useEffect } from 'react';
import { Header } from '@components/Header';
import { LineChart } from '@components/LineChart';
import clinicalApi from '@api/clinicalApi';
import { DashboardCard } from '@pages/DasboardCard';

// Define interfaces for type safety
interface DashboardStats {
  totalClients: number;
  newClients: number;
  activeClients: number;
  caitaUsed: number;
}

interface MonthlyStat {
  month: string;
  value: number;
}

interface ApiResponse {
  success: boolean;
  data?: {
    totalClients: number;
    newClients: number;
    activeClients: number;
    caitaUsed: number;
    monthlyStats?: Array<{
      month: string;
      clients: number;
    }>;
  };
}

const Dashboard: React.FC = () => {
  const [dashboardStats, setDashboardStats] = useState<DashboardStats>({
    totalClients: 0,
    newClients: 0,
    activeClients: 0,
    caitaUsed: 0
  });

  const [monthlyStats, setMonthlyStats] = useState<MonthlyStat[]>([
    { month: "Jan", value: 0 },
    { month: "Feb", value: 0 },
    { month: "Mar", value: 0 },
    { month: "Apr", value: 0 },
    { month: "May", value: 0 },
    { month: "Jun", value: 0 }
  ]);

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        setIsLoading(true);
        const api = new clinicalApi();
        const response: ApiResponse = await api.getDashboardStats();
        
        if (response.success && response.data) {
          // Update dashboard stats from backend
          setDashboardStats({
            totalClients: response.data.totalClients,
            newClients: response.data.newClients,
            activeClients: response.data.activeClients,
            caitaUsed: response.data.caitaUsed
          });

          // Update monthly stats from backend
          if (response.data.monthlyStats && response.data.monthlyStats.length > 0) {
            setMonthlyStats(response.data.monthlyStats.map((stat) => ({
              month: stat.month,
              value: stat.clients
            })));
          }
        }
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
        // Optionally set some error state or show a notification
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="loader">Loading...</div>
      </div>
    );
  }

  return (
    <>
      <div className='p-2 border-b-[0.5px] border-[#111827]/10 bg-white'>
        <Header title={'Dashboard'} isSearchBar={true} />
      </div>
      
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        <DashboardCard
          label="CAITA Used"
          value={dashboardStats.caitaUsed}
          percentage={-0.03}
        />
        <DashboardCard
          label="Total Clients"
          value={dashboardStats.totalClients}
          percentage={0.15}
          iconSize={20}
        />
        <DashboardCard
          label="New Clients"
          value={dashboardStats.newClients}
          percentage={-2.5}
        />
        <DashboardCard
          label="Active Clients"
          value={dashboardStats.activeClients}
          percentage={5}
        />
      </div>

      <div className='flex gap-2 w-full p-6'>
        <div className='w-full'>
          <LineChart
            categories={monthlyStats.map(stat => stat.month)}
            series={[{
              name: "Clients",
              data: monthlyStats.map(stat => stat.value)
            }]}
          />
        </div>
      </div>
    </>
  );
};

export default Dashboard;