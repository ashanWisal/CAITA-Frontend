import BaseApi from "@api/baseApi";
import { ClientStatus } from "@pages/clinicians/types/index.types";

export class AdminApi extends BaseApi {
  private baseUrl: string = "admin";

  async getAdminDashboardStats() {
    const { data } = await this.get(`${this.baseUrl}/dashboard`);
    console.log("Dashboard stats response:", data);
    return data;
  }
  
  async getAdminById(id: string) {
    const { data } = await this.get(`${this.baseUrl}/${id}`);
    return data;
  }
  // to get all clinicians
  async getAllClinicians(filters = {}, page = 1, page_size = 10) {
    const queryParams = new URLSearchParams({
      ...filters,
      page: page.toString(),
      page_size: page_size.toString(),
    });

    const { data } = await this.get(`${this.baseUrl}/clinicals?${queryParams}`);
    return data;
  }

  // In your ClinicianApi.ts file
  async updateClinicalStatus(params: {
    _id: string;
    status: ClientStatus;
    reason_to_inactive?: string;
  }) {
    try {
      const payload = {
        clinical_id: params._id,
        status: params.status,
        reason_to_inactive: params.reason_to_inactive || undefined,
      };

      const { data } = await this.put(
        `${this.baseUrl}/clinical-update-status`,
        payload
      );
      return data;
    } catch (error) {
      console.error("Error in updateClinicalStatus API call:", error);
      throw error;
    }
  }
}
