export interface DashboardStatsResponse {
  success: boolean;
  message: string;
  data: {
    totalClients: number;
    newClients: number;
    activeClients: number;
    caitaUsed: number;
    totalClientsPercentage: number;
    newClientsPercentage: number;
    activeClientsPercentage: number;
    caitaUsedPercentage: number;
    monthlyStats: Array<{
      month: string;
      clients: number;
    }>;
    weeklyCAITAStats: Array<{
      day: string;
      usage: number;
    }>;
  };
}
