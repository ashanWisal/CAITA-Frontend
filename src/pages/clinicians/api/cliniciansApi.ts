import BaseApi from "@api/baseApi";   

export class ClinicianApi extends BaseApi {
  private baseUrl: string = 'admin';

  async getAllClinicians(filters={}, page=1, page_size=10){
    const queryParams = new URLSearchParams({
      ...filters,
      page: page.toString(),
      page_size: page_size.toString()
    });
    const {data} = await this.get(`${this.baseUrl}/clinicals?${queryParams}`);
    return data;
  }
    
  async getClinicalById(id: string) {
    try {
      console.log(`Calling API endpoint: ${this.baseUrl}/clinical/${id}`);
      const response = await this.get(`${this.baseUrl}/clinical/${id}`);
      console.log("API raw response:", response);
      
      return {
        success: true,
        message: 'Clinical fetched successfully',
        data: response.data || response
      };
    } catch (error) {
      console.error("Error in getClinicalById:", error);
      
      // Return error in a consistent format
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to fetch clinical details',
        data: null
      };
    }
  }
}