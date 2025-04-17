import { ClinicianInformationDto } from "@dto/ClinicianInformation.dto";
import { DashboardStatsResponse } from "@pages/Dashboard/types/dashboard.types";
import BaseApi from "./baseApi";

export default class clinicalApi extends BaseApi {
  // updateClinician(updatedData: any) {
  //   throw new Error("Method not implemented.");
  // }
  private baseUrl: string = "clinical";

  async CreateClinical(dto: ClinicianInformationDto) {
    const { data } = await this.post(`${this.baseUrl}`, dto);
    return data;
  }

  async getDashboardStats(): Promise<DashboardStatsResponse> {
    try {
      // Add a loading state indicator if needed
      const { data } = await this.get(`${this.baseUrl}/dashboard`);
      console.log("API getDashboardStats response:", data);

      // Handle case where response doesn't have the expected structure
      if (!data || !data.data) {
        console.error("Invalid dashboard data structure received");
        return {
          success: false,
          message: "Failed to fetch dashboard data",
          data: {
            totalClients: 0,
            newClients: 0,
            activeClients: 0,
            caitaUsed: 0,
            totalClientsPercentage: 0,
            newClientsPercentage: 0,
            activeClientsPercentage: 0,
            caitaUsedPercentage: 0,
            monthlyStats: [],
            weeklyCAITAStats: [],
          },
        };
      }

      return data;
    } catch (error: any) {
      console.error("Error in getDashboardStats:", error);
      // You might want to handle specific error cases differently
      if (error.response && error.response.status === 401) {
        // Handle unauthorized access
        console.error("Unauthorized access to dashboard data");
      }

      // Return a structured error response with default values
      return {
        success: false,
        message:
          error.message || "An error occurred while fetching dashboard data",
        data: {
          totalClients: 0,
          newClients: 0,
          activeClients: 0,
          caitaUsed: 0,
          totalClientsPercentage: 0,
          newClientsPercentage: 0,
          activeClientsPercentage: 0,
          caitaUsedPercentage: 0,
          monthlyStats: [],
          weeklyCAITAStats: [],
        },
      };
    }
  }
  async getClinicalById(id: string) {
    const { data } = await this.get(`${this.baseUrl}/${id}`);
    return data;
  }
  async updateClinician(profileData: any) {
    const { data } = await this.put(`${this.baseUrl}`, profileData);
    return data;
  }
  async updateClinicalPassword(passwordData: any) {
    const { data } = await this.post(`${this.baseUrl}/update-my-password`, passwordData);
    return data;
  }

   async getClientDashboardStats(): Promise<DashboardStatsResponse> {
      try {
        const { data } = await this.get(`${this.baseUrl}/client-dashboard`);
        return {
          success: true,
          message: "Dashboard statistics fetched successfully",
          data: data.data || {
            totalClients: 0,
            newClients: 0,
            activeClients: 0,
            caitaUsed: 0,
            totalClientsPercentage: 0,
            newClientsPercentage: 0,
            activeClientsPercentage: 0,
            caitaUsedPercentage: 0,
            monthlyStats: [],
            weeklyCAITAStats: [],
          },
        };
      } catch (error: any) {
        console.error("Error fetching client dashboard stats:", error);
        return {
          success: false,
          message: error.message || "Failed to fetch dashboard statistics",
          data: {
            totalClients: 0,
            newClients: 0,
            activeClients: 0,
            caitaUsed: 0,
            totalClientsPercentage: 0,
            newClientsPercentage: 0,
            activeClientsPercentage: 0,
            caitaUsedPercentage: 0,
            monthlyStats: [],
            weeklyCAITAStats: [],
          },
        };
      }
    }
  
}
