// Types for dashboard data

export interface WeeklyCAITAStats {
    day: string;
    usage: number;
  }
  
  export interface MonthlyStats {
    month: string;
    clients: number;
  }
  
  export interface DashboardStats {
    totalClients: number;
    newClients: number;
    activeClients: number;
    caitaUsed: number;
    totalClientsPercentage: number;
    newClientsPercentage: number;
    activeClientsPercentage: number;
    caitaUsedPercentage: number;
    monthlyStats: MonthlyStats[];
    weeklyCAITAStats: WeeklyCAITAStats[];
  }
  
  export interface DashboardStatsResponse {
    success: boolean;
    message: string;
    data: DashboardStats;
  }