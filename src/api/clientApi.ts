import BaseApi from "./baseApi";
import { CreateClientDto } from "@/../../src/components/Clients/dtos/Client.dto";

export class ClientApi extends BaseApi {
  private baseUrl: string = "clients";

  async createClient(dto: CreateClientDto) {
    try {
      // Without file upload, send as JSON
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

  async getAllClients(filters = {}, page = 1, pageSize = 10) {
    const queryParams = new URLSearchParams({
      ...filters,
      page: page.toString(),
      pageSize: pageSize.toString(),
    });

    const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
    return data;
  }
}

// Export as a singleton instance
export const clientApi = new ClientApi();
