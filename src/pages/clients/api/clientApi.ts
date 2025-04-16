import BaseApi from "@api/baseApi";
import { CreateClientDto } from "../dtos/Client.dto";
import { DashboardStatsResponse } from "@pages/Dashboard/types/dashboard.types";

export class ClientApi extends BaseApi {
  private baseUrl: string = "clients";

  async createClient(dto: CreateClientDto) {
    try {
      const { data } = await this.post(this.baseUrl, dto);
      return data;
    } catch (error: any) {
      console.error("Error in createClient:", error);

      if (error.response?.data) {
        console.error("Server validation errors:", error.response.data);
      }
      throw error;
    }
  }

  async updateClient(dto: any) {
    try {
      const { data } = await this.put(this.baseUrl, dto);
      return data;
    } catch (error: any) {
      console.error("Error in updateClient:", error);

      if (error.response?.data) {
        console.error("Server validation errors:", error.response.data);
      }
      throw error;
    }
  }

  async getAllClients(filters = {}, page = 1, pageSize = 10) {
    const queryParams = new URLSearchParams({
      ...filters,
      page: page.toString(),
      pageSize: pageSize.toString(),
    });

    const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
    return data;
  }

  async getClientById(id: string) {
    const { data } = await this.get(`${this.baseUrl}/${id}`);
    return data;
  }

  async updateClientStatus(updateData: any) {
    const { data } = await this.put(
      `${this.baseUrl}/update-status`,
      updateData
    );
    return data;
  }

  async deleteClients(
    ids: string[],
    clinicalId: string,
    deleteReason?: string
  ) {
    const { data } = await this.delete(this.baseUrl, {
      _ids: ids,
      deleteReason: deleteReason || `Deleted by clinical: ${clinicalId}`,
    });
    return data;
  }

  async updateMyPassword(passwordData: any) {
    const { data } = await this.post(
      `${this.baseUrl}/update-my-password`,
      passwordData
    );
    return data;
  }

  async resetClientPassword(passwordData: any) {
    const { data } = await this.post(
      `${this.baseUrl}/reset-client-password`,
      passwordData
    );
    return data;
  }

  async updateMyProfile(profileData: any) {
    const { data } = await this.put(
      `${this.baseUrl}/update-profile`,
      profileData
    );
    return data;
  }

  async forgotPassword(email: string) {
    const { data } = await this.post(`${this.baseUrl}/forgot-password`, {
      email,
    });
    return data;
  }

  async resetPassword(resetData: any) {
    const { data } = await this.post(
      `${this.baseUrl}/reset-password`,
      resetData
    );
    return data;
  }
}

// Export as a singleton instance
export const clientApi = new ClientApi();
