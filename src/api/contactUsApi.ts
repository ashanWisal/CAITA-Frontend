import BaseApi from "./baseApi";
import { ContactUsDto } from "@dto/ContactUs.dto";

export default class contactUsApi extends BaseApi {
  private baseUrl: string = "contact-requests";

  async SubmitContactUs(dto: ContactUsDto) {
    const { data } = await this.post(`${this.baseUrl}`, dto);
    return data;
  }

  async getAllRequest(
    filters: {
      page?: number;
      pageSize?: number;
      status?: string;
      search?: string;
      startDate?: string;
      endDate?: string;
    } = {}
  ) {
    const queryParams = new URLSearchParams();

    // Add pagination
    queryParams.append("page", (filters.page || 1).toString());
    queryParams.append("pageSize", (filters.pageSize || 10).toString());

    // Add status filter if provided
    if (filters.status && filters.status !== "all") {
      queryParams.append("status", filters.status.toUpperCase());
    }

    // Add search filter if provided
    if (filters.search) {
      queryParams.append("search", filters.search);
    }

    // Add date range filters if provided
    if (filters.startDate) {
      queryParams.append("startDate", filters.startDate);
    }

    if (filters.endDate) {
      queryParams.append("endDate", filters.endDate);
    }

    const { data } = await this.get(`${this.baseUrl}?${queryParams}`);
    return data;
  }

  async getRequestById(id: string) {
    const { data } = await this.get(`${this.baseUrl}/${id}`);
    return data;
  }

  async updateRequestStatus(
    id: string,
    status: string,
    adminResponse?: string
  ) {
    const { data } = await this.put(`${this.baseUrl}/update-status`, {
      _id: id,
      status: status.toUpperCase(),
      adminResponse:
        adminResponse || `Request has been ${status.toLowerCase()}.`,
    });
    return data;
  }
}
